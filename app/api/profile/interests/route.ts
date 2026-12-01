import { createServerSupabaseClient } from '@/lib/supabase/server';
import { interestSelectionSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const { data, error } = await supabase
    .from('user_interests')
    .select('interest_id')
    .eq('user_id', user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data: data?.map(d => d.interest_id) || [] });
}

export async function PATCH(request: Request) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const formData = await request.formData();
  const interestIds = formData.getAll('interest_ids') as string[];
  const validated = interestSelectionSchema.safeParse({ interest_ids: interestIds });

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
  }

  await supabase.from('user_interests').delete().eq('user_id', user.id);

  const { error } = await supabase
    .from('user_interests')
    .insert(validated.data.interest_ids.map(interest_id => ({ user_id: user.id, interest_id })));

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data } = await supabase
    .from('user_interests')
    .select('interest_id')
    .eq('user_id', user.id);

  return NextResponse.json({ data: data?.map(d => d.interest_id) || [] });
}