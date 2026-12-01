import { createServerSupabaseClient } from '@/lib/supabase/server';
import { connectionSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

interface InterestItem {
  id: string;
  name: string;
  category: string;
}

export async function GET() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const { data: connRows, error } = await supabase
    .from('connections')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const connectedUserIds = (connRows || []).map(c => c.connected_user_id);
  const profilesMap = new Map<string, {
    id: string;
    user_id: string;
    display_name: string | null;
    bio: string | null;
    avatar_url: string | null;
    is_discoverable: boolean;
    show_display_name: boolean;
    show_bio: boolean;
    show_interests: boolean;
    show_activity: boolean;
  }>();
  const interestsMap = new Map<string, InterestItem[]>();

  if (connectedUserIds.length > 0) {
    const [{ data: profilesData }, { data: uiData }] = await Promise.all([
      supabase
        .from('profiles')
        .select('id, user_id, display_name, bio, avatar_url, is_discoverable, show_display_name, show_bio, show_interests, show_activity')
        .in('user_id', connectedUserIds),
      supabase
        .from('user_interests')
        .select('user_id, interest:interests ( id, name, category )')
        .in('user_id', connectedUserIds),
    ]);

    for (const p of profilesData || []) {
      profilesMap.set(p.user_id, p);
    }
    for (const row of uiData || []) {
      const interest = row.interest as unknown as InterestItem | null;
      if (!interest) continue;
      const list = interestsMap.get(row.user_id) || [];
      list.push(interest);
      interestsMap.set(row.user_id, list);
    }
  }

  const connections = (connRows || []).map(conn => {
    const profile = profilesMap.get(conn.connected_user_id);
    const userInterests = interestsMap.get(conn.connected_user_id) || [];

    return {
      ...conn,
      connected_user: profile
        ? {
            id: profile.id,
            user_id: profile.user_id,
            display_name: profile.show_display_name ? profile.display_name : null,
            bio: profile.show_bio ? profile.bio : null,
            avatar_url: profile.avatar_url,
            is_discoverable: profile.is_discoverable,
            show_display_name: profile.show_display_name,
            show_bio: profile.show_bio,
            show_interests: profile.show_interests,
            show_activity: profile.show_activity,
            interests: profile.show_interests ? userInterests : [],
          }
        : null,
    };
  });

  return NextResponse.json({ data: connections });
}

export async function POST(request: Request) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const validated = connectionSchema.safeParse(body);

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
  }

  const targetUserId = validated.data.connected_user_id;

  if (targetUserId === user.id) {
    return NextResponse.json({ error: 'Cannot connect to yourself' }, { status: 400 });
  }

  const [{ data: existing }, { data: blockCheck }, { data: myInterests }, { data: targetInterests }] =
    await Promise.all([
      supabase
        .from('connections')
        .select('id')
        .eq('user_id', user.id)
        .eq('connected_user_id', targetUserId)
        .maybeSingle(),
      supabase
        .from('blocks')
        .select('id')
        .or(`and(blocker_id.eq.${targetUserId},blocked_id.eq.${user.id}),and(blocker_id.eq.${user.id},blocked_id.eq.${targetUserId})`)
        .maybeSingle(),
      supabase.from('user_interests').select('interest_id').eq('user_id', user.id),
      supabase.from('user_interests').select('interest_id').eq('user_id', targetUserId),
    ]);

  if (existing) {
    return NextResponse.json({ error: 'Connection already exists' }, { status: 409 });
  }

  if (blockCheck) {
    return NextResponse.json({ error: 'Cannot connect to this user' }, { status: 403 });
  }

  const mySet = new Set((myInterests || []).map(i => i.interest_id));
  const targetSet = new Set((targetInterests || []).map(i => i.interest_id));
  const unionSet = new Set<string>();
  mySet.forEach(id => unionSet.add(id));
  targetSet.forEach(id => unionSet.add(id));
  let sharedCount = 0;
  targetSet.forEach(id => {
    if (mySet.has(id)) sharedCount++;
  });
  const compatibility_score = unionSet.size > 0 ? Math.round((sharedCount / unionSet.size) * 100) : 0;

  const { data: created, error } = await supabase
    .from('connections')
    .insert({
      user_id: user.id,
      compatibility_score,
      ...validated.data,
    })
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: 'Connection saved', data: created }, { status: 201 });
}
