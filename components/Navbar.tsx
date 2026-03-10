'use client';

import Link from 'next/link';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { motion } from 'framer-motion';

export function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-3 glass border-b border-white/5"
    >
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-7 h-7 rounded-lg bg-[#0052FF] flex items-center justify-center group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-shadow">
          <span className="text-sm">💀</span>
        </div>
        <span className="font-black text-white text-lg">
          Body<span className="text-[#0052FF]">Count</span>
        </span>
      </Link>

      <div className="flex items-center gap-4">
        <Link
          href="/leaderboard"
          className="text-gray-400 hover:text-white text-sm transition-colors hidden sm:block"
        >
          Leaderboard
        </Link>
        <ConnectButton
          showBalance={false}
          chainStatus="icon"
          accountStatus={{ smallScreen: 'avatar', largeScreen: 'address' }}
        />
      </div>
    </motion.nav>
  );
}
