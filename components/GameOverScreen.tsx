'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { BODY_COUNT_ABI, CONTRACT_ADDRESS } from '@/lib/contract';

interface GameOverScreenProps {
  score: number;
  highScore: number;
  onPlayAgain: () => void;
}

export function GameOverScreen({ score, highScore, onPlayAgain }: GameOverScreenProps) {
  const { address, isConnected } = useAccount();
  const [submitted, setSubmitted] = useState(false);

  const { writeContract, data: txHash, isPending, isError, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  const isNewHighScore = score >= highScore;

  const handleSubmit = () => {
    if (!isConnected || score === 0) return;
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: BODY_COUNT_ABI,
      functionName: 'submitScore',
      args: [BigInt(score)],
    });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0B0D] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-[#0052FF]/10 via-transparent to-transparent" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 250, damping: 25 }}
        className="glass-strong rounded-3xl p-8 md:p-12 max-w-md w-full mx-4 text-center shadow-2xl glow-blue"
      >
        {/* Game Over title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="text-6xl mb-4">💀</div>
          <h1 className="text-4xl font-black text-white mb-2">GAME OVER</h1>
        </motion.div>

        {/* Score */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
          className="my-8"
        >
          <p className="text-gray-400 text-sm uppercase tracking-widest mb-2">Your Score</p>
          <div className="text-7xl font-black text-white text-glow">{score}</div>

          {isNewHighScore && score > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-3 inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-4 py-2 rounded-full text-sm font-bold"
            >
              NEW PERSONAL BEST!
            </motion.div>
          )}
        </motion.div>

        {/* High score */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-xl p-4 mb-6"
        >
          <p className="text-gray-400 text-xs uppercase tracking-widest">Personal Best</p>
          <p className="text-2xl font-bold text-[#0052FF]">{Math.max(score, highScore)}</p>
        </motion.div>

        {/* Onchain submission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-3"
        >
          {isConnected ? (
            <>
              {!submitted && (
                <button
                  onClick={handleSubmit}
                  disabled={score === 0 || isPending}
                  className="w-full py-4 rounded-2xl font-bold text-white text-lg bg-[#0052FF] hover:bg-[#0040cc] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed glow-blue-sm"
                >
                  {isPending ? 'Confirming...' : 'Submit Score Onchain'}
                  <span className="ml-2">⛓</span>
                </button>
              )}

              {isConfirming && (
                <div className="flex items-center justify-center gap-2 text-blue-400 text-sm">
                  <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                  Submitting to Base Sepolia...
                </div>
              )}

              {isConfirmed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-center gap-2 text-green-400 text-sm bg-green-500/10 rounded-xl p-3"
                >
                  ✓ Score submitted onchain!
                </motion.div>
              )}

              {isError && (
                <div className="text-red-400 text-xs bg-red-500/10 rounded-xl p-3">
                  {error?.message?.slice(0, 80) || 'Transaction failed'}
                </div>
              )}
            </>
          ) : (
            <div className="glass rounded-xl p-3 text-gray-400 text-sm">
              Connect your wallet to submit your score onchain
            </div>
          )}

          <button
            onClick={onPlayAgain}
            className="w-full py-4 rounded-2xl font-bold text-white text-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-200"
          >
            Play Again
          </button>

          <a
            href="/leaderboard"
            className="block text-center text-[#0052FF] hover:text-blue-300 text-sm transition-colors duration-200 mt-2"
          >
            View Leaderboard →
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
}
