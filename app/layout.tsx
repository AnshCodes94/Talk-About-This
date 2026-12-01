import type { Metadata, Viewport } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const sora = Sora({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: {
    default: 'CommonGround - Connect Through Shared Interests',
    template: '%s | CommonGround',
  },
  description:
    'Discover meaningful connections through shared interests. Privacy-first, secure, and built for genuine conversations.',
  keywords: ['connections', 'interests', 'networking', 'social', 'privacy', 'common ground'],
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
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0713' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${sora.variable} font-sans antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
