'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { profileSchema, interestSelectionSchema } from '@/lib/validation/schemas';
import { revalidatePath } from 'next/cache';

export async function getProfile(userId: string) {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    return { error: error.message };
  }

  return { data };
}

export async function updateProfile(formData: FormData) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const validated = profileSchema.safeParse({
    display_name: formData.get('display_name') || undefined,
    bio: formData.get('bio') || undefined,
    avatar_url: formData.get('avatar_url') || undefined,
    is_discoverable: formData.get('is_discoverable') === 'true',
    show_display_name: formData.get('show_display_name') === 'true',
    show_bio: formData.get('show_bio') === 'true',
    show_interests: formData.get('show_interests') === 'true',
    show_activity: formData.get('show_activity') === 'true',
    ai_personalization_consent: formData.get('ai_personalization_consent') === 'true',
    analytics_consent: formData.get('analytics_consent') === 'true',
  });

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  const { error } = await supabase
    .from('profiles')
    .upsert(
      {
        user_id: user.id,
        ...validated.data,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id' }
    );

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/profile');
  revalidatePath('/settings/privacy');
  return { success: 'Profile updated' };
}

export async function getUserInterests(userId: string) {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from('user_interests')
    .select('interest_id')
    .eq('user_id', userId);

  if (error) {
    return { error: error.message };
  }

  return { data: data?.map(d => d.interest_id) || [] };
}

export async function updateUserInterests(formData: FormData) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const interestIds = formData.getAll('interest_ids') as string[];
  const validated = interestSelectionSchema.safeParse({ interest_ids: interestIds });

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  await supabase.from('user_interests').delete().eq('user_id', user.id);

  const { error } = await supabase
    .from('user_interests')
    .insert(validated.data.interest_ids.map(interest_id => ({ user_id: user.id, interest_id })));

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/onboarding');
  revalidatePath('/profile');
  revalidatePath('/settings/privacy');
  return { success: 'Interests updated' };
}

export async function getAllInterests() {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from('interests')
    .select('*')
    .order('category')
    .order('name');

  if (error) {
    return { error: error.message };
  }

  return { data: data || [] };
}