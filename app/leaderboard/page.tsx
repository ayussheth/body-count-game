'use client';

import { useReadContract, useAccount } from 'wagmi';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { ParticleBackground } from '@/components/ParticleBackground';
import { BODY_COUNT_ABI, CONTRACT_ADDRESS } from '@/lib/contract';

interface ScoreEntry {
  player: `0x${string}`;
  score: bigint;
  timestamp: bigint;
}

function truncateAddress(addr: string): string {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

function timeAgo(timestamp: bigint): string {
  const ts = Number(timestamp) * 1000;
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (mins > 0) return `${mins}m ago`;
  return 'just now';
}

const RANK_COLORS = [
  'from-yellow-400/20 to-yellow-600/10 border-yellow-500/30 text-yellow-400',
  'from-gray-300/20 to-gray-500/10 border-gray-400/30 text-gray-300',
  'from-orange-400/20 to-orange-600/10 border-orange-500/30 text-orange-400',
];

const RANK_ICONS = ['🥇', '🥈', '🥉'];

export default function LeaderboardPage() {
  const { address } = useAccount();

  const { data: leaderboard, isLoading, error, refetch } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: BODY_COUNT_ABI,
    functionName: 'getLeaderboard',
    args: [BigInt(20)],
  });

  const { data: playerScore } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: BODY_COUNT_ABI,
    functionName: 'getScore',
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });

  const { data: totalPlayers } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: BODY_COUNT_ABI,
    functionName: 'playerCount',
  });

  const entries = (leaderboard as ScoreEntry[] | undefined) ?? [];

  return (
    <div className="min-h-screen bg-[#0A0B0D] relative">
      <ParticleBackground />
      <Navbar />

      <div className="relative z-10 max-w-2xl mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#0052FF] flex items-center justify-center glow-blue">
              <span className="text-xl">🏆</span>
            </div>
            <h1 className="text-4xl font-black text-white">Leaderboard</h1>
          </div>
          <p className="text-gray-400 text-sm">Onchain high scores on Base Sepolia</p>

          {totalPlayers !== undefined && (
            <div className="mt-3 inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm">
              <span className="w-2 h-2 bg-[#0052FF] rounded-full animate-pulse" />
              <span className="text-gray-300">{totalPlayers.toString()} players</span>
            </div>
          )}
        </motion.div>

        {/* Player's own score */}
        {address && playerScore !== undefined && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-strong rounded-2xl p-4 mb-6 flex items-center justify-between border border-[#0052FF]/20"
          >
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-widest">Your Best Score</p>
              <p className="text-white font-mono text-sm mt-0.5">{truncateAddress(address)}</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-black text-[#0052FF]">{playerScore.toString()}</p>
            </div>
          </motion.div>
        )}

        {/* Table */}
        {isLoading ? (
          <div className="flex flex-col items-center gap-4 py-16">
            <div className="w-10 h-10 border-2 border-[#0052FF] border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-400">Loading from Base Sepolia...</p>
          </div>
        ) : error ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass rounded-2xl p-8 text-center"
          >
            <p className="text-gray-400 mb-2">Contract not yet deployed or no scores yet.</p>
            <p className="text-gray-600 text-sm">
              Deploy the contract and set NEXT_PUBLIC_CONTRACT_ADDRESS to see scores.
            </p>
            <button
              onClick={() => refetch()}
              className="mt-4 px-4 py-2 rounded-xl glass text-[#0052FF] text-sm hover:bg-white/5 transition-colors"
            >
              Retry
            </button>
          </motion.div>
        ) : entries.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass rounded-2xl p-12 text-center"
          >
            <div className="text-5xl mb-4">🎮</div>
            <p className="text-white font-bold text-xl mb-2">No scores yet!</p>
            <p className="text-gray-400 text-sm">Be the first to submit a score onchain.</p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {entries.map((entry, index) => {
              const isTop3 = index < 3;
              const rankClass = isTop3 ? RANK_COLORS[index] : '';
              const isYou = address && entry.player.toLowerCase() === address.toLowerCase();

              return (
                <motion.div
                  key={entry.player}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative flex items-center gap-4 rounded-2xl p-4 border transition-all ${
                    isTop3
                      ? `bg-gradient-to-r ${rankClass}`
                      : 'glass border-white/5 hover:border-white/10'
                  } ${isYou ? 'ring-1 ring-[#0052FF]/50' : ''}`}
                >
                  {/* Rank */}
                  <div className="w-10 text-center">
                    {isTop3 ? (
                      <span className="text-2xl">{RANK_ICONS[index]}</span>
                    ) : (
                      <span className="text-gray-500 font-bold text-lg">#{index + 1}</span>
                    )}
                  </div>

                  {/* Address */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-gray-200 truncate">
                        {truncateAddress(entry.player)}
                      </span>
                      {isYou && (
                        <span className="text-xs bg-[#0052FF]/20 text-[#0052FF] px-2 py-0.5 rounded-full border border-[#0052FF]/30">
                          you
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-xs mt-0.5">{timeAgo(entry.timestamp)}</p>
                  </div>

                  {/* Score */}
                  <div className="text-right">
                    <span
                      className={`text-2xl font-black ${isTop3 ? '' : 'text-white'}`}
                    >
                      {entry.score.toString()}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Back to game */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#0052FF] hover:bg-[#0040cc] text-white font-bold px-6 py-3 rounded-2xl transition-all duration-200 glow-blue-sm"
          >
            Play Game
            <span>→</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
