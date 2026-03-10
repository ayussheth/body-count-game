'use client';

import { motion } from 'framer-motion';

interface VSDividerProps {
  score: number;
  scorePulse: boolean;
}

export function VSDivider({ score, scorePulse }: VSDividerProps) {
  return (
    <div className="hidden md:flex absolute inset-y-0 left-1/2 -translate-x-1/2 flex-col items-center justify-center z-30 pointer-events-none">
      {/* Top line */}
      <div className="flex-1 w-0.5 bg-gradient-to-b from-transparent to-[#0052FF]/60" />

      {/* VS circle */}
      <motion.div
        animate={{
          boxShadow: [
            '0 0 30px rgba(0,82,255,0.5), 0 0 60px rgba(0,82,255,0.2)',
            '0 0 50px rgba(0,82,255,0.8), 0 0 100px rgba(0,82,255,0.4)',
            '0 0 30px rgba(0,82,255,0.5), 0 0 60px rgba(0,82,255,0.2)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="vs-circle w-16 h-16 rounded-full flex items-center justify-center"
      >
        <span className="text-white font-black text-sm tracking-widest">VS</span>
      </motion.div>

      {/* Score badge */}
      <motion.div
        key={score}
        animate={
          scorePulse
            ? { scale: [1, 1.4, 1], color: ['#ffffff', '#00e676', '#ffffff'] }
            : {}
        }
        transition={{ duration: 0.4 }}
        className="mt-3 glass px-3 py-1.5 rounded-full text-center"
      >
        <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest">Score</p>
        <p className="text-white text-xl font-black">{score}</p>
      </motion.div>

      {/* Bottom line */}
      <div className="flex-1 w-0.5 bg-gradient-to-t from-transparent to-[#0052FF]/60 mt-4" />
    </div>
  );
}
