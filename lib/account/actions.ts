'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';
import { redirect } from 'next/navigation';

export async function exportUserData() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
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

  return { data: exportData };
}

export async function deleteAccount() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const adminClient = createAdminSupabaseClient();
  const { error } = await adminClient.auth.admin.deleteUser(user.id);

  if (error) {
    return { error: error.message };
  }

  redirect('/');
}

export async function getUserPreferences(userId: string) {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from('user_preferences')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error && error.code !== 'PGRST116') {
    return { error: error.message };
  }

  return { data: data || { theme: 'system', email_notifications: true, push_notifications: true } };
}

export async function updateUserPreferences(formData: FormData) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase
    .from('user_preferences')
    .upsert({
      user_id: user.id,
      theme: formData.get('theme') as 'light' | 'dark' | 'system',
      email_notifications: formData.get('email_notifications') === 'true',
      push_notifications: formData.get('push_notifications') === 'true',
      updated_at: new Date().toISOString(),
    });

  if (error) {
    return { error: error.message };
  }

  return { success: 'Preferences updated' };
}