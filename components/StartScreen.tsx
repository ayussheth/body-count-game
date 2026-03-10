'use client';

import { motion } from 'framer-motion';
import { ConnectButton } from '@rainbow-me/rainbowkit';

interface StartScreenProps {
  highScore: number;
  onStart: () => void;
}

export function StartScreen({ highScore, onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0A0B0D] relative overflow-hidden px-4">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0052FF]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      {/* Logo area */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-center mb-8 relative z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-[#0052FF] flex items-center justify-center shadow-lg glow-blue">
            <span className="text-2xl">💀</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white">
            Body<span className="text-[#0052FF]">Count</span>
          </h1>
        </div>
        <p className="text-gray-400 text-lg max-w-sm mx-auto leading-relaxed">
          Guess whose follower count is <span className="text-white font-semibold">higher or lower</span>. How far can you go?
        </p>
      </motion.div>

      {/* Cards preview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex items-center gap-4 mb-10 relative z-10"
      >
        {['Vitalik', 'CZ', 'Elon'].map((name, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="glass rounded-2xl px-4 py-3 text-center hidden sm:block"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#0052FF]/30 to-purple-500/20 rounded-full mx-auto mb-2" />
            <p className="text-white text-sm font-semibold">{name}</p>
            <p className="text-[#0052FF] text-xs font-mono">?M followers</p>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col items-center gap-4 relative z-10 w-full max-w-xs"
      >
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={onStart}
          className="w-full py-5 rounded-2xl bg-[#0052FF] hover:bg-[#0040cc] text-white font-black text-xl tracking-wide shadow-xl glow-blue transition-all duration-200"
        >
          Start Game
        </motion.button>

        {highScore > 0 && (
          <div className="glass rounded-xl px-5 py-2 text-center">
            <span className="text-gray-400 text-sm">Best: </span>
            <span className="text-white font-bold">{highScore}</span>
          </div>
        )}

        <div className="mt-2">
          <ConnectButton
            showBalance={false}
            chainStatus="icon"
            accountStatus="avatar"
          />
        </div>

        <a
          href="/leaderboard"
          className="text-[#0052FF] hover:text-blue-300 text-sm transition-colors"
        >
          View Leaderboard →
        </a>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-6 text-center text-gray-600 text-xs relative z-10"
      >
        Built on Base • Onchain high scores
      </motion.div>
    </div>
  );
}
