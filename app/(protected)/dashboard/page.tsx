import { createServerSupabaseClient, getUser } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import type { ComponentType } from 'react';
import { ArrowRight, Compass, Heart, Shield, Sparkles, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Reveal } from '@/components/layout/reveal';

export const dynamic = 'force-dynamic';

const quickActions: { href: string; icon: ComponentType<{ className?: string }>; title: string; description: string }[] = [
  { href: '/onboarding', icon: Sparkles, title: 'Complete onboarding', description: 'Set up your profile and interests' },
  { href: '/profile', icon: User, title: 'Edit profile', description: 'Update what others see' },
  { href: '/settings/privacy', icon: Shield, title: 'Privacy settings', description: 'Control your visibility' },
];

export default async function DashboardPage() {
  const user = await getUser();

  if (!user) {
    redirect('/login');
  }

  const supabase = createServerSupabaseClient();
  const { count: connectionsCount } = await supabase
    .from('connections')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id);

  const count = connectionsCount || 0;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Reveal>
        <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
              Dashboard
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight">Welcome back</h1>
            <p className="mt-2 text-muted-foreground">
              Manage your connections and discover people on your wavelength.
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/discover">
              <Compass className="h-4 w-4" /> Discover people
            </Link>
          </Button>
        </section>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card className="relative h-full overflow-hidden border-primary/15 bg-gradient-to-br from-primary/[0.08] via-card to-brand-cyan/[0.05]">
            <CardContent className="p-8">
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <Heart className="h-4 w-4" /> Your connections
              </div>
              <p className="mt-4 font-display text-6xl font-extrabold leading-none text-gradient">{count}</p>
              <p className="mt-2 text-muted-foreground">
                {count === 0
                  ? 'No saved connections yet — your first match is waiting.'
                  : `Saved ${count === 1 ? 'connection' : 'connections'} so far.`}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href={count === 0 ? '/discover' : '/connections'}>
                    {count === 0 ? 'Discover people' : 'Manage connections'}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/profile">Edit profile</Link>
                </Button>
              </div>
            </CardContent>
            <Heart className="pointer-events-none absolute -bottom-8 -right-6 h-40 w-40 text-primary/10" />
          </Card>
        </Reveal>

        <Reveal delay={100}>
          <Card className="h-full">
            <CardContent className="flex h-full flex-col p-8">
              <span className="inline-grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-violet/15 to-brand-cyan/15 text-primary ring-1 ring-primary/15">
                <Compass className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">Discover</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">
                Find people who share your interests. Only opted-in profiles appear here.
              </p>
              <Button asChild variant="outline" className="mt-5 w-full">
                <Link href="/discover">Browse profiles</Link>
              </Button>
            </CardContent>
          </Card>
        </Reveal>
      </div>

      <section className="mt-10">
        <h2 className="font-display text-lg font-semibold">Quick actions</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {quickActions.map((action, i) => (
            <Reveal key={action.href} delay={i * 80}>
              <Link
                href={action.href}
                className="group flex h-full flex-col rounded-2xl border border-border/80 bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow"
              >
                <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <action.icon className="h-5 w-5" />
                </span>
                <span className="mt-4 flex items-center justify-between font-display text-base font-semibold">
                  {action.title}
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                </span>
                <span className="mt-1 text-sm text-muted-foreground">{action.description}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
