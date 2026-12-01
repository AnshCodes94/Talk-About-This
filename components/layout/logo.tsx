import Link from 'next/link';

export function Logo({
  href = '/',
  variant = 'default',
  className = '',
}: {
  href?: string;
  variant?: 'default' | 'light';
  className?: string;
}) {
  const wordColor = variant === 'light' ? 'text-white' : 'text-foreground';

  return (
    <Link
      href={href}
      aria-label="CommonGround home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-brand-violet via-brand-fuchsia to-brand-cyan shadow-lg shadow-primary/30 ring-1 ring-white/20 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="9" cy="12" r="5.6" fill="white" fillOpacity="0.95" />
          <circle cx="15" cy="12" r="5.6" fill="white" fillOpacity="0.55" />
        </svg>
      </span>
      <span className={`font-display text-lg font-semibold tracking-tight ${wordColor}`}>
        Common<span className="text-gradient">Ground</span>
      </span>
    </Link>
  );
}
