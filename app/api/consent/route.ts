import { createServerSupabaseClient } from '@/lib/supabase/server';
import { consentSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const { data, error } = await supabase
    .from('user_consents')
    .select('*')
    .eq('user_id', user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data: data || [] });
}

export async function POST(request: Request) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const formData = await request.formData();
  const validated = consentSchema.safeParse({
    consent_type: formData.get('consent_type'),
    accepted: formData.get('accepted') === 'true',
    policy_version: formData.get('policy_version'),
  });

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
  }

  const now = new Date().toISOString();
  const updateData = validated.data.accepted
    ? { accepted: true, accepted_at: now, withdrawn_at: null }
    : { accepted: false, withdrawn_at: now };

  const { error } = await supabase
    .from('user_consents')
    .upsert({
      user_id: user.id,
      consent_type: validated.data.consent_type,
      policy_version: validated.data.policy_version,
      ...updateData,
    });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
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

  return NextResponse.json({ success: 'Consent updated' });
}