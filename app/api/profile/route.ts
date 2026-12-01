import { createServerSupabaseClient } from '@/lib/supabase/server';
import { profileSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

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
    .single();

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

  const formData = await request.formData();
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
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
  }

  const { error } = await supabase
    .from('profiles')
    .upsert({
      user_id: user.id,
      ...validated.data,
      updated_at: new Date().toISOString(),
    });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.id)
    .single();

  return NextResponse.json({ data });
}