import { createServerSupabaseClient } from '@/lib/supabase/server';
import { discoveryFiltersSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

interface InterestItem {
  id: string;
  name: string;
  category: string;
}

export async function GET(request: Request) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const validated = discoveryFiltersSchema.safeParse({
    interests: searchParams.get('interests')?.split(',').filter(Boolean) || undefined,
    min_compatibility: searchParams.get('min_compatibility')
      ? Number(searchParams.get('min_compatibility'))
      : undefined,
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
    page_size: searchParams.get('page_size') ? Number(searchParams.get('page_size')) : 10,
  });

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
  }

  const { page, page_size, interests: filterInterestIds, min_compatibility } = validated.data;

  // Fetch current user's interests, blocks, and existing connections in parallel
  const [
    { data: myInterestsRows },
    { data: blocks },
    { data: reverseBlocks },
    { data: existingConnections },
    { data: rawProfiles, error: profilesError },
  ] = await Promise.all([
    supabase.from('user_interests').select('interest_id').eq('user_id', user.id),
    supabase.from('blocks').select('blocked_id').eq('blocker_id', user.id),
    supabase.from('blocks').select('blocker_id').eq('blocked_id', user.id),
    supabase.from('connections').select('connected_user_id').eq('user_id', user.id),
    supabase
      .from('profiles')
      .select('id, user_id, display_name, bio, avatar_url, is_discoverable, show_display_name, show_bio, show_interests, show_activity, created_at')
      .eq('is_discoverable', true)
      .neq('user_id', user.id)
      .order('created_at', { ascending: false }),
  ]);

  if (profilesError) {
    return NextResponse.json({ error: profilesError.message }, { status: 500 });
  }

  const excludedUserIds = new Set<string>([
    ...(blocks?.map(b => b.blocked_id) || []),
    ...(reverseBlocks?.map(b => b.blocker_id) || []),
  ]);
  const connectedUserIds = new Set<string>(
    existingConnections?.map(c => c.connected_user_id) || []
  );
  const myInterestSet = new Set<string>(myInterestsRows?.map(r => r.interest_id) || []);

  const candidateProfiles = (rawProfiles || []).filter(p => !excludedUserIds.has(p.user_id));
  const candidateUserIds = candidateProfiles.map(p => p.user_id);

  // Fetch interests for candidate profiles separately (user_interests references auth.users, not profiles)
  const interestsByUser = new Map<string, InterestItem[]>();
  if (candidateUserIds.length > 0) {
    const { data: userInterestsData, error: uiError } = await supabase
      .from('user_interests')
      .select('user_id, interest:interests ( id, name, category )')
      .in('user_id', candidateUserIds);

    if (uiError) {
      return NextResponse.json({ error: uiError.message }, { status: 500 });
    }

    for (const row of userInterestsData || []) {
      const interest = row.interest as unknown as InterestItem | null;
      if (!interest) continue;
      const list = interestsByUser.get(row.user_id) || [];
      list.push(interest);
      interestsByUser.set(row.user_id, list);
    }
  }

  // Score, filter, and apply privacy visibility controls
  const enriched = candidateProfiles
    .map(profile => {
      const allUserInterests = interestsByUser.get(profile.user_id) || [];
      const userInterestIds = new Set(allUserInterests.map(i => i.id));

      // Compute Jaccard similarity percentage
      const unionSet = new Set<string>();
      myInterestSet.forEach(id => unionSet.add(id));
      userInterestIds.forEach(id => unionSet.add(id));
      let sharedCount = 0;
      userInterestIds.forEach(id => {
        if (myInterestSet.has(id)) sharedCount++;
      });
      const compatibility_score = unionSet.size > 0 ? Math.round((sharedCount / unionSet.size) * 100) : 0;

      return {
        profile,
        allUserInterests,
        userInterestIds,
        compatibility_score,
      };
    })
    .filter(({ userInterestIds, compatibility_score }) => {
      if (filterInterestIds && filterInterestIds.length > 0) {
        const matchesFilter = filterInterestIds.some(id => userInterestIds.has(id));
        if (!matchesFilter) return false;
      }
      if (min_compatibility !== undefined && min_compatibility > 0) {
        if (compatibility_score < min_compatibility) return false;
      }
      return true;
    })
    .sort((a, b) => b.compatibility_score - a.compatibility_score);

  const total = enriched.length;
  const from = (page - 1) * page_size;
  const to = from + page_size;
  const paged = enriched.slice(from, to).map(({ profile, allUserInterests, compatibility_score }) => ({
    id: profile.id,
    user_id: profile.user_id,
    display_name: profile.show_display_name ? profile.display_name : null,
    bio: profile.show_bio ? profile.bio : null,
    avatar_url: profile.avatar_url,
    interests: profile.show_interests ? allUserInterests : [],
    compatibility_score,
    is_connected: connectedUserIds.has(profile.user_id),
    conversation_starters: null,
  }));

  return NextResponse.json({
    data: paged,
    total,
    page,
    pageSize: page_size,
    hasMore: total > to,
  });
}
