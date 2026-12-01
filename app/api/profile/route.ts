import { createServerSupabaseClient } from '@/lib/supabase/server';
import { profileSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const BOOLEAN_FIELDS = [
  'is_discoverable',
  'show_display_name',
  'show_bio',
  'show_interests',
  'show_activity',
  'ai_personalization_consent',
  'analytics_consent',
] as const;

const STRING_FIELDS = ['display_name', 'bio', 'avatar_url'] as const;

function parseBooleanValue(val: unknown): boolean | undefined {
  if (typeof val === 'boolean') return val;
  if (val === 'true' || val === 'on' || val === '1') return true;
  if (val === 'false' || val === 'off' || val === '0') return false;
  return undefined;
}

export async function GET() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function PATCH(request: Request) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const payload: Record<string, unknown> = {};
  const contentType = request.headers.get('content-type') || '';

  try {
    if (contentType.includes('application/json')) {
      const body = await request.json();
      if (!body || typeof body !== 'object') {
        return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
      }
      for (const key of STRING_FIELDS) {
        if (key in body && body[key] !== undefined) {
          payload[key] = body[key] === null ? '' : String(body[key]);
        }
      }
      for (const key of BOOLEAN_FIELDS) {
        if (key in body) {
          const parsed = parseBooleanValue(body[key]);
          if (parsed !== undefined) payload[key] = parsed;
        }
      }
    } else {
      const formData = await request.formData();
      for (const key of STRING_FIELDS) {
        if (formData.has(key)) {
          const val = formData.get(key);
          if (typeof val === 'string') {
            payload[key] = val;
          }
        }
      }
      for (const key of BOOLEAN_FIELDS) {
        if (formData.has(key)) {
          const parsed = parseBooleanValue(formData.get(key));
          if (parsed !== undefined) payload[key] = parsed;
        }
      }
    }
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const validated = profileSchema.safeParse(payload);

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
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
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data, error: fetchError } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle();

  if (fetchError) {
    return NextResponse.json({ error: fetchError.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}
