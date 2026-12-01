'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { consentSchema } from '@/lib/validation/schemas';
import { revalidatePath } from 'next/cache';

export async function getUserConsents(userId: string) {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from('user_consents')
    .select('*')
    .eq('user_id', userId);

  if (error) {
    return { error: error.message };
  }

  return { data: data || [] };
}

export async function updateConsent(formData: FormData) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const validated = consentSchema.safeParse({
    consent_type: formData.get('consent_type'),
    accepted: formData.get('accepted') === 'true',
    policy_version: formData.get('policy_version'),
  });

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  const now = new Date().toISOString();
  const updateData = validated.data.accepted
    ? { accepted: true, accepted_at: now, withdrawn_at: null }
    : { accepted: false, withdrawn_at: now };

  const { error } = await supabase
    .from('user_consents')
    .upsert(
      {
        user_id: user.id,
        consent_type: validated.data.consent_type,
        policy_version: validated.data.policy_version,
        ...updateData,
      },
      { onConflict: 'user_id,consent_type,policy_version' }
    );

  if (error) {
    return { error: error.message };
  }

  if (validated.data.consent_type === 'ai_personalization') {
    await supabase
      .from('profiles')
      .update({ ai_personalization_consent: validated.data.accepted, updated_at: now })
      .eq('user_id', user.id);
  }

  if (validated.data.consent_type === 'analytics') {
    await supabase
      .from('profiles')
      .update({ analytics_consent: validated.data.accepted, updated_at: now })
      .eq('user_id', user.id);
  }

  revalidatePath('/settings/privacy');
  return { success: 'Consent updated' };
}

export async function getPrivacySettings(userId: string) {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('is_discoverable, show_display_name, show_bio, show_interests, show_activity, ai_personalization_consent, analytics_consent')
    .eq('user_id', userId)
    .single();

  if (error) {
    return { error: error.message };
  }

  return { data };
}