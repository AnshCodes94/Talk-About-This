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

  let interestIds: unknown;
  const contentType = request.headers.get('content-type') || '';

  try {
    if (contentType.includes('application/json')) {
      const body = await request.json();
      interestIds = body?.interest_ids;
    } else {
      const formData = await request.formData();
      interestIds = formData.getAll('interest_ids').map(String);
    }
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const validated = interestSelectionSchema.safeParse({ interest_ids: interestIds });

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
  }

  const { error: deleteError } = await supabase
    .from('user_interests')
    .delete()
    .eq('user_id', user.id);

  if (deleteError) {
    return NextResponse.json({ error: deleteError.message }, { status: 500 });
  }

  const { error: insertError } = await supabase
    .from('user_interests')
    .insert(validated.data.interest_ids.map(interest_id => ({ user_id: user.id, interest_id })));

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  const { data, error: fetchError } = await supabase
    .from('user_interests')
    .select('interest_id')
    .eq('user_id', user.id);

  if (fetchError) {
    return NextResponse.json({ error: fetchError.message }, { status: 500 });
  }

  return NextResponse.json({ data: data?.map(d => d.interest_id) || [] });
}
