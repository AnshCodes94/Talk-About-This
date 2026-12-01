import { createServerSupabaseClient } from '@/lib/supabase/server';
import { blockSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const uuidSchema = z.string().uuid();

export async function POST(request: Request) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const validated = blockSchema.safeParse(body);

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
  }

  if (validated.data.blocked_user_id === user.id) {
    return NextResponse.json({ error: 'Cannot block yourself' }, { status: 400 });
  }

  const { error } = await supabase
    .from('blocks')
    .insert({
      blocker_id: user.id,
      blocked_id: validated.data.blocked_user_id,
    });

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json({ error: 'User already blocked' }, { status: 409 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: 'User blocked' });
}

export async function DELETE(request: Request) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const blockedUserId = searchParams.get('blocked_user_id');

  if (!blockedUserId || !uuidSchema.safeParse(blockedUserId).success) {
    return NextResponse.json({ error: 'Valid blocked_user_id required' }, { status: 400 });
  }

  const { error } = await supabase
    .from('blocks')
    .delete()
    .eq('blocker_id', user.id)
    .eq('blocked_id', blockedUserId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: 'User unblocked' });
}
