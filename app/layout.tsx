import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Toaster } from 'sonner';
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
  title: 'MaydayMap - Emergency Numbers Worldwide',
  description:
    'Find emergency phone numbers for any country instantly. Police, fire, ambulance - one click away, wherever you are.',
  openGraph: {
    title: 'MaydayMap - Emergency Numbers Worldwide',
    description:
      'Find emergency phone numbers for any country instantly. Police, fire, ambulance - one click away, wherever you are.',
    type: 'website',
    siteName: 'MaydayMap',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MaydayMap - Emergency Numbers Worldwide',
    description:
      'Find emergency phone numbers for any country instantly. Police, fire, ambulance - one click away, wherever you are.',
  },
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
