import { createServerSupabaseClient } from '@/lib/supabase/server';
import { connectionSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const { data, error } = await supabase
    .from('connections')
    .select(`
      *,
      connected_user:profiles!connections_connected_user_id_fkey (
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
        user_interests (
          interest:interests ( name, category )
        )
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const connections = (data || []).map(conn => {
    const profile = conn.connected_user;
    const showFields = {
      display_name: profile?.show_display_name,
      bio: profile?.show_bio,
      interests: profile?.show_interests,
      activity: profile?.show_activity,
    };

    return {
      ...conn,
      connected_user: profile ? {
        ...profile,
        display_name: showFields.display_name ? profile.display_name : null,
        bio: showFields.bio ? profile.bio : null,
        interests: showFields.interests
          ? profile.user_interests?.map((ui: any) => ui.interest).filter(Boolean) || []
          : [],
      } : null,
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

  const body = await request.json();
  const validated = connectionSchema.safeParse(body);

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
  }

  if (validated.data.connected_user_id === user.id) {
    return NextResponse.json({ error: 'Cannot connect to yourself' }, { status: 400 });
  }

  const { data: existing } = await supabase
    .from('connections')
    .select('id')
    .eq('user_id', user.id)
    .eq('connected_user_id', validated.data.connected_user_id)
    .single();

  if (existing) {
    return NextResponse.json({ error: 'Connection already exists' }, { status: 409 });
  }

  const { data: blockCheck } = await supabase
    .from('blocks')
    .select('id')
    .eq('blocker_id', validated.data.connected_user_id)
    .eq('blocked_id', user.id)
    .single();

  if (blockCheck) {
    return NextResponse.json({ error: 'Cannot connect to this user' }, { status: 403 });
  }

  const { error } = await supabase
    .from('connections')
    .insert({
      user_id: user.id,
      ...validated.data,
    });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: 'Connection saved' });
}