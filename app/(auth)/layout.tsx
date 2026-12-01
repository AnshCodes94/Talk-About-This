import Link from 'next/link';
import { Check, Quote, Sparkles } from 'lucide-react';
import { Aurora } from '@/components/layout/aurora';
import { Logo } from '@/components/layout/logo';
import { Reveal } from '@/components/layout/reveal';

const benefits = [
  'Opt-in discovery — private until you say otherwise',
  'AI icebreakers grounded in shared interests',
  'Full control: export or delete your data anytime',
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen lg:grid lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-[#0b0713] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Aurora />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black 30%, transparent 75%)',
          }}
        />

        <div className="relative z-10">
          <Logo variant="light" />
        </div>

        <div className="relative z-10 max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-brand-cyan" />
            Privacy-first matching
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight">
            Find the people who actually{' '}
            <span className="bg-gradient-to-r from-brand-violet via-brand-fuchsia to-brand-cyan bg-clip-text text-transparent">
              get you.
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/65">
            CommonGround pairs you with people who share your passions — not your follower count.
          </p>

          <ul className="mt-8 space-y-3">
            {benefits.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-cyan/20 text-brand-cyan">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 max-w-md rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
          <Quote className="h-5 w-5 text-brand-cyan/70" />
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            &ldquo;The compatibility score is scarily good. My best conversations all started around shared
            trail-running routes.&rdquo;
          </p>
          <div className="mt-4 flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand-violet to-brand-cyan text-[11px] font-bold text-white">
              AM
            </span>
            <div>
              <p className="text-xs font-semibold text-white">Aisha M.</p>
              <p className="text-[11px] text-white/55">Climate researcher</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Form panel */}
      <main className="relative flex min-h-screen items-center justify-center px-4 py-12">
        <div aria-hidden className="absolute inset-0 -z-10 bg-aurora opacity-50 lg:hidden" />
        <div className="w-full max-w-md">
          <div className="mb-8 flex justify-center lg:hidden">
            <Logo />
          </div>
          <Reveal>{children}</Reveal>
          <p className="mt-8 text-center text-xs text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">
              ← Back to home
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
