import type { Metadata } from 'next';
import '@/styles/globals.css';
import { Livvic } from 'next/font/google';
import { RootProvider } from '@/providers';

const livvic = Livvic({
  subsets: ['latin'],
  variable: '--font-livvic',
  weight: ['100', '200', '300', '400', '500', '600', '700', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rahul — Fullstack Developer',
  description:
    'Fullstack developer with 3+ years building production web applications. Based in Kathmandu, Nepal.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className={`${livvic.variable} bg-light dark:bg-dark antialiased`}>
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
