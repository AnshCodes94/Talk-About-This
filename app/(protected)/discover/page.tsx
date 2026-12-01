'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

export default function DiscoverPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      {/* Discover page content rendered client-side only */}
    </Suspense>
  );
}

// Force dynamic rendering - no static generation
export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';