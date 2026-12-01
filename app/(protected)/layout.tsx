import { AppHeader } from '@/components/layout/app-header';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[38rem] bg-aurora opacity-30"
      />
      <AppHeader />
      <div className="relative flex-1">{children}</div>
    </div>
  );
}
