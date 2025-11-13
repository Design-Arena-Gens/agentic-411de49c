import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MBTI Personality Quiz | Design Arena Inspired',
  description:
    'Discover your MBTI personality type with an immersive quiz inspired by DesignArena\'s assessment experience.',
  metadataBase: new URL('https://agentic-411de49c.vercel.app'),
  openGraph: {
    title: 'MBTI Personality Quiz',
    description: 'Take the interactive MBTI personality quiz and uncover your cognitive preferences.',
    url: 'https://agentic-411de49c.vercel.app',
    siteName: 'MBTI Personality Quiz',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MBTI Personality Quiz',
    description: 'Interactive MBTI quiz with dynamic insights and shareable results.'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
