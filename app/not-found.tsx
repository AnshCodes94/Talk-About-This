import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { Aurora } from '@/components/layout/aurora';
import { Logo } from '@/components/layout/logo';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center">
      <Aurora />
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-60" />
      <Logo />
      <p className="mt-10 font-display text-7xl font-extrabold leading-none text-gradient sm:text-9xl">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">This page wandered off.</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you are looking for does not exist or has moved. Let us get you back to solid ground.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/discover">
            <Compass className="h-4 w-4" /> Explore
          </Link>
        </Button>
      </div>
    </div>
  );
}
