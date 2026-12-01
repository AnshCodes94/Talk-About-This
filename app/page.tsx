import Link from 'next/link';
import type { ComponentType } from 'react';
import {
  ArrowRight,
  Brain,
  Check,
  Compass,
  Fingerprint,
  Globe,
  Heart,
  Lock,
  MessageCircle,
  Quote,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { Reveal } from '@/components/layout/reveal';
import { Aurora } from '@/components/layout/aurora';
import { Button } from '@/components/ui/button';

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
      <Sparkles className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

function StaticSwitch({ on }: { on: boolean }) {
  return (
    <span
      className={`relative inline-flex h-6 w-11 items-center rounded-full px-0.5 transition-colors ${
        on ? 'bg-primary' : 'bg-muted'
      }`}
    >
      <span
        className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
          on ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </span>
  );
}

function HeroCard() {
  const tags = ['Photography', 'Trail running', 'Climate tech', 'Lo-fi'];

  return (
    <div className="relative isolate mx-auto w-full max-w-sm">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-brand-violet/40 via-brand-fuchsia/30 to-brand-cyan/40 blur-3xl animate-pulse-glow"
      />

      <div className="absolute -right-4 -top-7 z-20 glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl animate-float">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand-cyan/15 text-brand-cyan">
          <Heart className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold leading-tight">3 shared interests</p>
          <p className="text-[10px] text-muted-foreground">Photography, running&hellip;</p>
        </div>
      </div>

      <div className="relative rounded-3xl glass p-6 shadow-elevated animate-float-slow">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-violet to-brand-cyan text-lg font-bold text-white shadow-lg shadow-primary/30">
              M
            </div>
            <div>
              <p className="font-display font-semibold leading-tight">Maya R.</p>
              <p className="text-xs text-muted-foreground">Designer &middot; trail runner</p>
            </div>
          </div>

          <div className="relative h-16 w-16 shrink-0">
            <svg viewBox="0 0 80 80" className="h-16 w-16 -rotate-90">
              <defs>
                <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" style={{ stopColor: 'hsl(var(--brand-violet))' }} />
                  <stop offset="100%" style={{ stopColor: 'hsl(var(--brand-cyan))' }} />
                </linearGradient>
              </defs>
              <circle cx="40" cy="40" r="34" fill="none" className="stroke-border" strokeWidth="6" />
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="url(#ring-grad)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="213.6"
                strokeDashoffset="17"
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center leading-none">
                <p className="font-display text-lg font-bold">
                  92<span className="text-[10px]">%</span>
                </p>
                <p className="text-[9px] text-muted-foreground">match</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border/70 bg-muted/50 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-border/70 bg-muted/40 p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" /> AI icebreaker
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            &ldquo;Saw you are into analog photography &mdash; film or digital?&rdquo;
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-brand-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse-glow" />
            Opted-in &middot; private
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-violet via-brand-fuchsia to-brand-cyan px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-primary/30">
            Say hello <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      <div className="absolute -bottom-7 -left-4 z-20 glass flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-xl animate-float [animation-delay:-3s]">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand-violet/15 text-brand-violet">
          <ShieldCheck className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold leading-tight">Private by default</p>
          <p className="text-[10px] text-muted-foreground">You control what is visible</p>
        </div>
      </div>
    </div>
  );
}

const steps = [
  {
    icon: Users,
    title: 'Build your profile',
    description: 'Describe your vibe in a sentence or two. Add an avatar or stay low-key — it is up to you.',
  },
  {
    icon: Compass,
    title: 'Pick your interests',
    description: 'Choose from curated interests across tech, art, outdoors and more. We surface the overlap.',
  },
  {
    icon: MessageCircle,
    title: 'Match & start talking',
    description: 'See a real compatibility score, then break the ice with AI-generated conversation starters.',
  },
];

const features: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
  span: string;
  accent: string;
  icebreakers?: string[];
}[] = [
  {
    icon: Brain,
    title: 'AI that breaks the ice',
    description:
      'Grounded in your shared interests, not generic small talk. Every suggestion is a real opener you can send.',
    span: 'lg:col-span-2',
    accent: 'from-brand-violet/20 to-brand-fuchsia/15',
    icebreakers: ['Ask about their latest side project', 'Compare favourite trail routes'],
  },
  {
    icon: Shield,
    title: 'Privacy by design',
    description: 'Discovery is opt-in. Field-level visibility, consent tracking, and zero trackers by default.',
    span: '',
    accent: 'from-brand-cyan/20 to-brand-violet/10',
  },
  {
    icon: Compass,
    title: 'Real compatibility',
    description: 'We score matches on shared interests and values — not follower counts or photos.',
    span: '',
    accent: 'from-brand-fuchsia/20 to-brand-cyan/10',
  },
  {
    icon: Lock,
    title: 'Granular controls',
    description: 'Toggle exactly which fields are visible, and withdraw consent instantly, anytime.',
    span: '',
    accent: 'from-brand-violet/15 to-brand-cyan/10',
  },
  {
    icon: Fingerprint,
    title: 'Secure by default',
    description: 'Row-level security, verified sessions, and validation on every single endpoint.',
    span: '',
    accent: 'from-brand-cyan/15 to-brand-fuchsia/10',
  },
  {
    icon: Globe,
    title: 'You own your data',
    description:
      'Export everything as JSON or delete your account completely. No dark patterns, no lock-in — just control.',
    span: 'lg:col-span-3',
    accent: 'from-brand-violet/15 via-brand-fuchsia/10 to-brand-cyan/15',
  },
];

const testimonials = [
  {
    quote:
      'I met people who actually get the niche things I love. The AI openers made first messages feel effortless.',
    name: 'Priya N.',
    role: 'Product designer',
    initials: 'PN',
  },
  {
    quote:
      'Finally a platform that respects privacy. Nothing is public until I say so, and I can wipe everything in one click.',
    name: 'Daniel K.',
    role: 'Backend engineer',
    initials: 'DK',
  },
  {
    quote:
      'The compatibility score is scarily good. My best conversations all started around shared trail-running routes.',
    name: 'Aisha M.',
    role: 'Climate researcher',
    initials: 'AM',
  },
  {
    quote:
      'It feels like the opposite of doomscrolling — intentional, calm, and built around things that matter.',
    name: 'Leo T.',
    role: 'Indie musician',
    initials: 'LT',
  },
];

const privacyRows = [
  { label: 'Profile discoverable', on: true },
  { label: 'Show display name', on: true },
  { label: 'Show bio', on: false },
  { label: 'AI personalization', on: true },
  { label: 'Analytics', on: false },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <Aurora />
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-70" />
          <div className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 lg:pb-32 lg:pt-24">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <Reveal>
                  <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse-glow" />
                    Now matching by what you actually care about
                  </span>
                </Reveal>

                <Reveal delay={80}>
                  <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                    Find your{' '}
                    <span className="text-gradient text-gradient-animated">common ground.</span>
                  </h1>
                </Reveal>

                <Reveal delay={160}>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                    CommonGround connects you with people who share your passions &mdash; not your follower
                    count. Privacy-first matching, AI icebreakers, and conversations that actually go
                    somewhere.
                  </p>
                </Reveal>

                <Reveal delay={240}>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button asChild size="lg">
                      <Link href="/signup">
                        Start connecting <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <Link href="/#how">See how it works</Link>
                    </Button>
                  </div>
                </Reveal>

                <Reveal delay={320}>
                  <div className="mt-10 grid max-w-md grid-cols-3 gap-6">
                    {[
                      { value: '92%', label: 'average match relevance' },
                      { value: '100%', label: 'opt-in discovery' },
                      { value: '0', label: 'trackers, ever' },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <p className="font-display text-2xl font-bold text-gradient">{stat.value}</p>
                        <p className="mt-1 text-xs leading-snug text-muted-foreground">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>

              <Reveal delay={200}>
                <HeroCard />
              </Reveal>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="relative py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <Kicker>How it works</Kicker>
                <h2 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  Three steps to a real connection.
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  No swiping, no algorithms farming your attention. Just a calmer path to people on your
                  wavelength.
                </p>
              </div>
            </Reveal>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {steps.map((step, i) => (
                <Reveal key={step.title} delay={i * 110}>
                  <div className="group card-sheen relative h-full rounded-3xl border border-border/80 bg-card p-8 shadow-soft hover-lift">
                    <span className="pointer-events-none absolute right-6 top-5 font-display text-5xl font-extrabold text-muted/70">
                      0{i + 1}
                    </span>
                    <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-violet/15 via-brand-fuchsia/10 to-brand-cyan/15 text-primary ring-1 ring-primary/15">
                      <step.icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Features bento */}
        <section id="features" className="relative py-24">
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-40" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <Kicker>Features</Kicker>
                <h2 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  Everything you need to connect{' '}
                  <span className="text-gradient">authentically.</span>
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Thoughtful matching, genuine safety, and full control over your data &mdash; in one calm
                  place.
                </p>
              </div>
            </Reveal>

            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, i) => (
                <Reveal key={feature.title} delay={i * 80} className={feature.span}>
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-border/80 bg-card p-7 shadow-soft hover-lift">
                    <div
                      aria-hidden
                      className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${feature.accent} blur-2xl transition-opacity duration-500 group-hover:opacity-90`}
                    />
                    <span className="relative inline-grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-violet/15 to-brand-cyan/15 text-primary ring-1 ring-primary/15">
                      <feature.icon className="h-5 w-5" />
                    </span>
                    <h3 className="relative mt-5 font-display text-lg font-semibold">{feature.title}</h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>

                    {feature.icebreakers && (
                      <div className="relative mt-5 flex flex-wrap gap-2">
                        {feature.icebreakers.map((idea) => (
                          <span
                            key={idea}
                            className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground"
                          >
                            <Sparkles className="h-3 w-3 text-primary" /> {idea}
                          </span>
                        ))}
                      </div>
                    )}

                    {feature.span === 'lg:col-span-3' && (
                      <div className="relative mt-6 flex flex-wrap items-center gap-3">
                        <Button asChild size="sm" variant="outline">
                          <Link href="/signup">Create your account</Link>
                        </Button>
                        <span className="text-xs text-muted-foreground">
                          Takes less than a minute &middot; no card required
                        </span>
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section id="privacy" className="relative py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid items-center gap-14 lg:grid-cols-2">
              <Reveal>
                <div>
                  <Kicker>Privacy first</Kicker>
                  <h2 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                    Your data stays <span className="text-gradient">yours.</span>
                  </h2>
                  <p className="mt-4 max-w-lg text-lg text-muted-foreground">
                    Nothing is discoverable until you opt in. Decide exactly what people can see, and change
                    your mind whenever you like &mdash; your settings take effect instantly.
                  </p>

                  <ul className="mt-8 space-y-4">
                    {[
                      'Opt-in discovery, off by default',
                      'Field-level visibility controls',
                      'Consent withdrawals respected immediately',
                      'Export or delete everything, anytime',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-cyan/15 text-brand-cyan">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-sm text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button asChild variant="outline">
                      <Link href="/about">
                        Learn about our approach <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="relative isolate">
                  <div
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-cyan/20 via-brand-violet/20 to-brand-fuchsia/20 blur-2xl"
                  />
                  <div className="rounded-3xl glass p-6 shadow-elevated">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
                          <ShieldCheck className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-display text-sm font-semibold">Privacy controls</p>
                          <p className="text-xs text-muted-foreground">You are in charge</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-cyan/15 px-2.5 py-1 text-[11px] font-semibold text-brand-cyan">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                        Secure
                      </span>
                    </div>

                    <div className="mt-5 space-y-1">
                      {privacyRows.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-muted/50"
                        >
                          <span className="text-sm text-foreground">{row.label}</span>
                          <StaticSwitch on={row.on} />
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-border/70 bg-muted/40 px-3 py-2.5 text-xs text-muted-foreground">
                      <Lock className="h-3.5 w-3.5 text-primary" />
                      Changes apply instantly. Consent is logged for transparency.
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="relative py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <Kicker>Loved by people who care</Kicker>
                <h2 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  Real people. Real connections.
                </h2>
              </div>
            </Reveal>
          </div>

          <div className="marquee-pause relative mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max gap-6 animate-marquee">
              {[...testimonials, ...testimonials].map((t, i) => (
                <figure
                  key={`${t.name}-${i}`}
                  className="w-[340px] shrink-0 rounded-3xl border border-border/80 bg-card p-6 shadow-soft"
                >
                  <Quote className="h-6 w-6 text-primary/40" />
                  <blockquote className="mt-3 text-sm leading-relaxed text-foreground">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-violet to-brand-cyan text-xs font-bold text-white">
                      {t.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-tight">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <div className="relative isolate overflow-hidden rounded-[2rem] border border-primary/20 bg-gradient-to-br from-brand-violet/15 via-brand-fuchsia/10 to-brand-cyan/15 px-6 py-16 text-center sm:px-16">
                <Aurora />
                <div className="relative">
                  <h2 className="mx-auto max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                    Your people are out there. <span className="text-gradient">Go find them.</span>
                  </h2>
                  <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                    Join CommonGround in under a minute. Set your interests, choose your privacy, and start
                    finding common ground today.
                  </p>
                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Button asChild size="lg">
                      <Link href="/signup">
                        Create your free account <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <Link href="/login">I already have an account</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
