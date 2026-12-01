'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

function CallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    async function handleCallback() {
      const code = searchParams.get('code');
      const rawNext = searchParams.get('next') || '/dashboard';
      const next = rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/dashboard';

      if (code) {
        const supabase = createClient();
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) {
          toast.error('Authentication failed. Please try again.');
          router.push('/login');
          return;
        }
      }

      router.push(next);
      router.refresh();
    }

    handleCallback();
  }, [searchParams, router]);

  return (
    <div className="text-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
      <p className="text-muted-foreground">Completing sign in...</p>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Suspense fallback={<Loader2 className="h-8 w-8 animate-spin text-primary" />}>
        <CallbackContent />
      </Suspense>
    </div>
  );
}

export const dynamic = 'force-dynamic';
