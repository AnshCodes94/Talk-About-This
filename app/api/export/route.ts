import { createServerSupabaseClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const [
    { data: profile, error: profileError },
    { data: interests, error: interestsError },
    { data: connections, error: connectionsError },
    { data: preferences, error: preferencesError },
    { data: consents, error: consentsError },
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('user_id', user.id).maybeSingle(),
    supabase.from('user_interests').select('interest_id, interests(name, category)').eq('user_id', user.id),
    supabase.from('connections').select('*').eq('user_id', user.id),
    supabase.from('user_preferences').select('*').eq('user_id', user.id).maybeSingle(),
    supabase.from('user_consents').select('*').eq('user_id', user.id),
  ]);

  const firstError = profileError || interestsError || connectionsError || preferencesError || consentsError;
  if (firstError) {
    return NextResponse.json({ error: firstError.message }, { status: 500 });
  }

  const connectedUserIds = (connections || []).map(c => c.connected_user_id);
  const connectedProfilesMap = new Map<string, { display_name: string | null }>();
  if (connectedUserIds.length > 0) {
    const { data: connectedProfiles } = await supabase
      .from('profiles')
      .select('user_id, display_name, show_display_name')
      .in('user_id', connectedUserIds);

    for (const p of connectedProfiles || []) {
      connectedProfilesMap.set(p.user_id, {
        display_name: p.show_display_name ? p.display_name : null,
      });
    }
  }

  const exportData = {
    profile: profile ? { ...profile, user_id: undefined } : null,
    interests: interests || [],
    connections: (connections || []).map(c => ({
      ...c,
      user_id: undefined,
      connected_user: connectedProfilesMap.get(c.connected_user_id) || null,
    })),
    preferences: preferences ? { ...preferences, user_id: undefined } : null,
    consents: consents || [],
    exported_at: new Date().toISOString(),
  };

  return NextResponse.json({ data: exportData });
}
