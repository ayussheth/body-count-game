import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'BodyCount — Onchain Follower Guessing Game',
  description:
    'Higher or Lower game with crypto Twitter follower counts. Submit your high score onchain on Base.',
  openGraph: {
    title: 'BodyCount — Can you guess who has more followers?',
    description: 'A Higher/Lower game with crypto Twitter follower counts. Built on Base.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BodyCount — Onchain Follower Guessing Game',
    description: 'Higher or Lower with crypto Twitter. Score gets stored onchain on Base.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
