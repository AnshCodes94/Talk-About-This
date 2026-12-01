'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { connectionSchema, connectionUpdateSchema, reportSchema, blockSchema } from '@/lib/validation/schemas';
import { revalidatePath } from 'next/cache';

export async function getConnections(userId: string) {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from('connections')
    .select(`
      *,
      connected_user:profiles!connections_connected_user_id_fkey (
        id,
        user_id,
        display_name,
        bio,
        avatar_url,
        is_discoverable,
        show_display_name,
        show_bio,
        show_interests,
        show_activity
      )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    return { error: error.message };
  }

  return { data: data || [] };
}

export async function createConnection(formData: FormData) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const validated = connectionSchema.safeParse({
    connected_user_id: formData.get('connected_user_id'),
    private_notes: formData.get('private_notes') || undefined,
  });

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  if (validated.data.connected_user_id === user.id) {
    return { error: { _form: ['Cannot connect to yourself'] } };
  }

  const { data: existing } = await supabase
    .from('connections')
    .select('id')
    .eq('user_id', user.id)
    .eq('connected_user_id', validated.data.connected_user_id)
    .maybeSingle();

  if (existing) {
    return { error: { _form: ['Connection already exists'] } };
  }

  const { error } = await supabase
    .from('connections')
    .insert({
      user_id: user.id,
      ...validated.data,
    });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/connections');
  revalidatePath('/discover');
  return { success: 'Connection saved' };
}

export async function updateConnection(connectionId: string, formData: FormData) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const validated = connectionUpdateSchema.safeParse({
    private_notes: formData.get('private_notes') || undefined,
  });

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  const { error } = await supabase
    .from('connections')
    .update({ ...validated.data, updated_at: new Date().toISOString() })
    .eq('id', connectionId)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/connections');
  return { success: 'Connection updated' };
}

export async function deleteConnection(connectionId: string) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase
    .from('connections')
    .delete()
    .eq('id', connectionId)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/connections');
  revalidatePath('/discover');
  return { success: 'Connection removed' };
}

export async function createReport(formData: FormData) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const validated = reportSchema.safeParse({
    reported_user_id: formData.get('reported_user_id'),
    reason: formData.get('reason'),
    description: formData.get('description') || undefined,
  });

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  if (validated.data.reported_user_id === user.id) {
    return { error: { _form: ['Cannot report yourself'] } };
  }

  const { error } = await supabase
    .from('reports')
    .insert({
      reporter_id: user.id,
      ...validated.data,
    });

  if (error) {
    return { error: error.message };
  }

  return { success: 'Report submitted' };
}

export async function createBlock(formData: FormData) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const validated = blockSchema.safeParse({
    blocked_user_id: formData.get('blocked_user_id'),
  });

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  if (validated.data.blocked_user_id === user.id) {
    return { error: { _form: ['Cannot block yourself'] } };
  }

  const { error } = await supabase
    .from('blocks')
    .insert({
      blocker_id: user.id,
      blocked_id: validated.data.blocked_user_id,
    });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/connections');
  revalidatePath('/discover');
  return { success: 'User blocked' };
}

export async function deleteBlock(blockedUserId: string) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase
    .from('blocks')
    .delete()
    .eq('blocker_id', user.id)
    .eq('blocked_id', blockedUserId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/connections');
  revalidatePath('/discover');
  return { success: 'User unblocked' };
}