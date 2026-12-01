import { createServerSupabaseClient } from '@/lib/supabase/server';
import { aiGenerateSchema } from '@/lib/validation/schemas';
import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are a helpful assistant that generates conversation starters for people meeting for the first time.
Given two users' profiles and interests, generate 3-5 natural, engaging conversation starters.
Return ONLY a valid JSON object with a single key "starters" whose value is an array of strings, e.g. {"starters": ["..."]}. No markdown, no explanations.`;

const FALLBACK_STARTERS = [
  "What's something you're really passionate about?",
  'If you could learn any skill instantly, what would it be?',
  "What's the best book/movie/podcast you've encountered recently?",
  "What's a cause or issue you care deeply about?",
  'If you could have dinner with anyone, living or dead, who would it be?',
];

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

  const validated = aiGenerateSchema.safeParse(body);

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.flatten().fieldErrors }, { status: 400 });
  }

  const { target_user_id, context } = validated.data;

  const [
    { data: currentProfile },
    { data: targetProfile },
    { data: currentInterestsRows },
    { data: targetInterestsRows },
  ] = await Promise.all([
    supabase
      .from('profiles')
      .select('display_name, bio, ai_personalization_consent')
      .eq('user_id', user.id)
      .maybeSingle(),
    supabase
      .from('profiles')
      .select('display_name, bio, show_display_name, show_bio, show_interests')
      .eq('user_id', target_user_id)
      .maybeSingle(),
    supabase
      .from('user_interests')
      .select('interest:interests(name)')
      .eq('user_id', user.id),
    supabase
      .from('user_interests')
      .select('interest:interests(name)')
      .eq('user_id', target_user_id),
  ]);

  if (!targetProfile) {
    return NextResponse.json({ error: 'Target user not found' }, { status: 404 });
  }

  const aiApiUrl = process.env.AI_API_URL;
  const aiApiKey = process.env.AI_API_KEY;
  const hasConsent = Boolean(currentProfile?.ai_personalization_consent);

  if (!hasConsent || !aiApiUrl || !aiApiKey) {
    const fallback = FALLBACK_STARTERS.slice(0, 5);
    await supabase
      .from('connections')
      .update({ conversation_starters: fallback, updated_at: new Date().toISOString() })
      .eq('user_id', user.id)
      .eq('connected_user_id', target_user_id);

    return NextResponse.json({ data: fallback, fallback: true });
  }

  const currentInterests = (currentInterestsRows || [])
    .map(ui => (ui.interest as unknown as { name: string } | null)?.name)
    .filter((name): name is string => Boolean(name));

  const targetInterests = targetProfile.show_interests
    ? (targetInterestsRows || [])
        .map(ui => (ui.interest as unknown as { name: string } | null)?.name)
        .filter((name): name is string => Boolean(name))
    : [];

  const sharedInterests = currentInterests.filter(i => targetInterests.includes(i));

  const targetDisplayName = targetProfile.show_display_name
    ? targetProfile.display_name || 'Someone'
    : 'Someone';
  const targetBio = targetProfile.show_bio
    ? targetProfile.bio || 'Not provided'
    : 'Not provided';

  const prompt = `User A: ${currentProfile?.display_name || 'Someone'}
Bio: ${currentProfile?.bio || 'Not provided'}
Interests: ${currentInterests.join(', ') || 'None listed'}

User B: ${targetDisplayName}
Bio: ${targetBio}
Interests: ${targetInterests.join(', ') || 'None listed'}

Shared interests: ${sharedInterests.join(', ') || 'None'}
Additional context: ${context || 'None'}

Generate 3-5 natural conversation starters for User A to use when meeting User B.`;

  try {
    const response = await fetch(`${aiApiUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${aiApiKey}`,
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
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error('Empty AI response');
    }

    const parsed = JSON.parse(content);
    const starters: unknown = Array.isArray(parsed) ? parsed : parsed?.starters;

    if (!Array.isArray(starters) || !starters.every(s => typeof s === 'string')) {
      throw new Error('Invalid AI response format');
    }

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
