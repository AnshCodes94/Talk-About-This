import { createServerSupabaseClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const [
    { data: profile },
    { data: interests },
    { data: connections },
    { data: preferences },
    { data: consents },
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('user_id', user.id).single(),
    supabase.from('user_interests').select('interest_id, interests(name, category)').eq('user_id', user.id),
    supabase.from('connections').select('*, connected_user:profiles!connections_connected_user_id_fkey(display_name, bio, avatar_url)').eq('user_id', user.id),
    supabase.from('user_preferences').select('*').eq('user_id', user.id).single(),
    supabase.from('user_consents').select('*').eq('user_id', user.id),
  ]);

  const exportData = {
    profile: profile ? { ...profile, user_id: undefined } : null,
    interests: interests || [],
    connections: connections || [],
    preferences: preferences ? { ...preferences, user_id: undefined } : null,
    consents: consents || [],
    exported_at: new Date().toISOString(),
  };

  return NextResponse.json({ data: exportData });
}