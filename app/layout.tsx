import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: {
    default: 'CommonGround - Connect Through Shared Interests',
    template: '%s | CommonGround',
  },
  description: 'Discover meaningful connections through shared interests. Privacy-first, secure, and built for genuine conversations.',
  keywords: ['connections', 'interests', 'networking', 'social', 'privacy'],
  authors: [{ name: 'CommonGround' }],
  creator: 'CommonGround',
  publisher: 'CommonGround',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://commonground.app',
    siteName: 'CommonGround',
    title: 'CommonGround - Connect Through Shared Interests',
    description: 'Discover meaningful connections through shared interests.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CommonGround',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CommonGround',
    description: 'Discover meaningful connections through shared interests.',
    images: ['/og-image.png'],
  },
  verification: {
    other: {
      'google-site-verification': 'google-site-verification-code',
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}