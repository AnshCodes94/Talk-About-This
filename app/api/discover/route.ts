import { createServerSupabaseClient } from '@/lib/supabase/server';
import { discoveryFiltersSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const validated = discoveryFiltersSchema.safeParse({
    interests: searchParams.get('interests')?.split(',').filter(Boolean) || undefined,
    min_compatibility: searchParams.get('min_compatibility') ? Number(searchParams.get('min_compatibility')) : undefined,
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
    page_size: searchParams.get('page_size') ? Number(searchParams.get('page_size')) : 10,
  });

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
  }

  const { page, page_size, interests, min_compatibility } = validated.data;
  const from = (page - 1) * page_size;
  const to = from + page_size - 1;

  let query = supabase
    .from('profiles')
    .select(`
      id,
      user_id,
      display_name,
      bio,
      avatar_url,
      is_discoverable,
      show_display_name,
      show_bio,
      show_interests,
      show_activity,
      user_interests!inner (
        interest:interests ( name, category )
      )
    `, { count: 'exact' })
    .eq('is_discoverable', true)
    .neq('user_id', user.id)
    .range(from, to)
    .order('created_at', { ascending: false });

  if (interests && interests.length > 0) {
    query = query.in('user_interests.interest_id', interests);
  }

  if (min_compatibility !== undefined && min_compatibility > 0) {
    query = query.gte('compatibility_score', min_compatibility);
  }

  // Exclude blocked users
  const { data: blocks } = await supabase
    .from('blocks')
    .select('blocked_id')
    .eq('blocker_id', user.id);

  const blockedIds = blocks?.map(b => b.blocked_id) || [];
  if (blockedIds.length > 0) {
    query = query.not('user_id', 'in', `(${blockedIds.join(',')})`);
  }

  const { data: reverseBlocks } = await supabase
    .from('blocks')
    .select('blocker_id')
    .eq('blocked_id', user.id);

  const reverseBlockedIds = reverseBlocks?.map(b => b.blocker_id) || [];
  if (reverseBlockedIds.length > 0) {
    query = query.not('user_id', 'in', `(${reverseBlockedIds.join(',')})`);
  }

  const { data, error, count } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const profiles = (data || []).map(profile => {
    const showFields = {
      display_name: profile.show_display_name,
      bio: profile.show_bio,
      interests: profile.show_interests,
      activity: profile.show_activity,
    };

    return {
      id: profile.id,
      display_name: showFields.display_name ? profile.display_name : null,
      bio: showFields.bio ? profile.bio : null,
      avatar_url: profile.avatar_url,
      interests: showFields.interests
        ? profile.user_interests?.map((ui: any) => ui.interest).filter(Boolean) || []
        : [],
      compatibility_score: null,
      conversation_starters: null,
    };
  });

  return NextResponse.json({
    data: profiles,
    total: count || 0,
    page,
    pageSize: page_size,
    hasMore: (count || 0) > to + 1,
  });
}