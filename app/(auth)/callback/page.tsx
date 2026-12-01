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
      const authError = searchParams.get('error') || searchParams.get('error_code');
      const rawNext = searchParams.get('next') || '/dashboard';
      const next = rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/dashboard';

      if (authError) {
        toast.error(
          searchParams.get('error_description') || 'This link is invalid or has expired. Please try again.'
        );
        router.push('/login');
        return;
      }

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
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="mt-4 text-sm text-muted-foreground">Completing sign in...</p>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      }
    >
      <CallbackContent />
    </Suspense>
  );
}
