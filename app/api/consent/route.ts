import { createServerSupabaseClient } from '@/lib/supabase/server';
import { consentSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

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

  let rawConsentType: unknown;
  let rawAccepted: unknown;
  let rawPolicyVersion: unknown;

  const contentType = request.headers.get('content-type') || '';
  try {
    if (contentType.includes('application/json')) {
      const body = await request.json();
      rawConsentType = body?.consent_type;
      rawAccepted = body?.accepted;
      rawPolicyVersion = body?.policy_version;
    } else {
      const formData = await request.formData();
      rawConsentType = formData.get('consent_type');
      rawAccepted = formData.get('accepted') === 'true';
      rawPolicyVersion = formData.get('policy_version');
    }
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const validated = consentSchema.safeParse({
    consent_type: rawConsentType,
    accepted: Boolean(rawAccepted),
    policy_version: rawPolicyVersion,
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
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (validated.data.consent_type === 'ai_personalization') {
    const { error: profileError } = await supabase
      .from('profiles')
      .update({ ai_personalization_consent: validated.data.accepted, updated_at: now })
      .eq('user_id', user.id);

    if (profileError) {
      return NextResponse.json({ error: profileError.message }, { status: 500 });
    }
  }

  if (validated.data.consent_type === 'analytics') {
    const { error: profileError } = await supabase
      .from('profiles')
      .update({ analytics_consent: validated.data.accepted, updated_at: now })
      .eq('user_id', user.id);

    if (profileError) {
      return NextResponse.json({ error: profileError.message }, { status: 500 });
    }
  }

  return NextResponse.json({ success: 'Consent updated' });
}
