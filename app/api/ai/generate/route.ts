import { createServerSupabaseClient } from '@/lib/supabase/server';
import { aiGenerateSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const SYSTEM_PROMPT = `You are a helpful assistant that generates conversation starters for people meeting for the first time.
Given two users' profiles and interests, generate 3-5 natural, engaging conversation starters.
Return ONLY JSON in the form {"starters": ["...", "..."]}. No markdown, no explanations.`;

const FALLBACK_STARTERS = [
  "What's something you're really passionate about?",
  "If you could learn any skill instantly, what would it be?",
  "What's the best book/movie/podcast you've encountered recently?",
  "What's a cause or issue you care deeply about?",
  "If you could have dinner with anyone, living or dead, who would it be?",
];

function extractStarters(parsed: unknown): string[] {
  const candidate = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === 'object'
      ? Object.values(parsed as Record<string, unknown>).find(Array.isArray)
      : undefined;

  const starters = candidate?.filter((item): item is string => typeof item === 'string') ?? [];
  if (starters.length === 0) {
    throw new Error('Invalid AI response format');
  }
  return starters.slice(0, 5);
}

export async function POST(request: Request) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const body = await request.json();
  const validated = aiGenerateSchema.safeParse(body);

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
  }

  const { target_user_id, context } = validated.data;

  const [{ data: currentProfile }, { data: targetProfile }] = await Promise.all([
    supabase
      .from('profiles')
      .select('display_name, bio, user_interests(interest:interests(name, category))')
      .eq('user_id', user.id)
      .single(),
    supabase
      .from('profiles')
      .select('display_name, bio, user_interests(interest:interests(name, category))')
      .eq('user_id', target_user_id)
      .single(),
  ]);

  if (!targetProfile) {
    return NextResponse.json({ error: 'Target user not found' }, { status: 404 });
  }

  const currentInterests = currentProfile?.user_interests?.map((ui: any) => ui.interest?.name).filter(Boolean) || [];
  const targetInterests = targetProfile?.user_interests?.map((ui: any) => ui.interest?.name).filter(Boolean) || [];
  const sharedInterests = currentInterests.filter(i => targetInterests.includes(i));

  const prompt = `User A: ${currentProfile?.display_name || 'Someone'}
Bio: ${currentProfile?.bio || 'Not provided'}
Interests: ${currentInterests.join(', ') || 'None listed'}

User B: ${targetProfile?.display_name || 'Someone'}
Bio: ${targetProfile?.bio || 'Not provided'}
Interests: ${targetInterests.join(', ') || 'None listed'}

Shared interests: ${sharedInterests.join(', ') || 'None'}
Additional context: ${context || 'None'}

Generate 3-5 natural conversation starters for User A to use when meeting User B.`;

  try {
    const response = await fetch(`${process.env.AI_API_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.AI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL || 'gpt-4o-mini',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 500,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      throw new Error('AI request failed');
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;
    const starters = extractStarters(typeof content === 'string' ? JSON.parse(content) : content);

    await supabase
      .from('connections')
      .update({ conversation_starters: starters, updated_at: new Date().toISOString() })
      .eq('user_id', user.id)
      .eq('connected_user_id', target_user_id);

    return NextResponse.json({ data: starters });
  } catch {
    const fallback = FALLBACK_STARTERS.slice(0, 5);
    await supabase
      .from('connections')
      .update({ conversation_starters: fallback, updated_at: new Date().toISOString() })
      .eq('user_id', user.id)
      .eq('connected_user_id', target_user_id);

    return NextResponse.json({ data: fallback, fallback: true });
  }
}