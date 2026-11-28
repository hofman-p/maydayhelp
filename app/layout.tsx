import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Toaster } from 'sonner';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'MaydayMap - Emergency Numbers Worldwide',
  description:
    'Find emergency phone numbers for any country instantly. Police, fire, ambulance - one click away, wherever you are.',
  openGraph: {
    title: 'MaydayMap - Emergency Numbers Worldwide',
    description:
      'Find emergency phone numbers for any country instantly. Police, fire, ambulance - one click away, wherever you are.',
    type: 'website',
    siteName: 'MaydayMap',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MaydayMap - Emergency Numbers Worldwide',
    description:
      'Find emergency phone numbers for any country instantly. Police, fire, ambulance - one click away, wherever you are.',
    images: ['/og-image.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster
          theme="dark"
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#1a1a1a',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#ef4444',
            },
          }}
        />
      </body>
    </html>
  );
}
