'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Profile, formatFollowerCount } from '@/lib/profiles';

interface ProfileCardProps {
  profile: Profile;
  showCount: boolean;
  isLeft?: boolean;
  onGuess?: (direction: 'higher' | 'lower') => void;
  isRevealing?: boolean;
  isCorrect?: boolean | null;
}

export function ProfileCard({
  profile,
  showCount,
  isLeft = false,
  onGuess,
  isRevealing = false,
  isCorrect,
}: ProfileCardProps) {
  const categoryColors: Record<Profile['category'], string> = {
    crypto: 'from-blue-600/20 to-blue-900/10',
    defi: 'from-purple-600/20 to-purple-900/10',
    nft: 'from-pink-600/20 to-pink-900/10',
    tech: 'from-cyan-600/20 to-cyan-900/10',
    'indian-crypto': 'from-orange-600/20 to-orange-900/10',
  };

  const categoryBadge: Record<Profile['category'], string> = {
    crypto: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    defi: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    nft: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
    tech: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    'indian-crypto': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  };

  const categoryLabel: Record<Profile['category'], string> = {
    crypto: 'Crypto',
    defi: 'DeFi',
    nft: 'NFT',
    tech: 'Tech',
    'indian-crypto': 'Web3 India',
  };

  return (
    <div
      className={`relative h-full flex flex-col items-center justify-center p-6 md:p-10 bg-gradient-to-br ${categoryColors[profile.category]} overflow-hidden`}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none" />

      {/* Result overlay */}
      {isRevealing && isCorrect !== null && !isLeft && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`absolute inset-0 pointer-events-none ${
            isCorrect
              ? 'bg-green-500/10 border-2 border-green-500/30'
              : 'bg-red-500/10 border-2 border-red-500/30'
          }`}
        />
      )}

      <div className="relative z-10 flex flex-col items-center gap-5 max-w-xs w-full">
        {/* Category badge */}
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full border ${categoryBadge[profile.category]}`}
        >
          {categoryLabel[profile.category]}
        </span>

        {/* Avatar */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative w-28 h-28 md:w-36 md:h-36"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#0052FF]/40 to-purple-500/20 blur-xl" />
          <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-white/10 ring-offset-2 ring-offset-transparent">
            <Image
              src={profile.profileImageUrl}
              alt={profile.displayName}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </motion.div>

        {/* Name & handle */}
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
            {profile.displayName}
          </h2>
          <p className="text-[#0052FF] font-mono text-sm mt-1">@{profile.handle}</p>
          {profile.bio && (
            <p className="text-gray-400 text-xs mt-2 max-w-[200px] mx-auto leading-relaxed">
              {profile.bio}
            </p>
          )}
        </div>

        {/* Follower count */}
        <div className="text-center">
          <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold mb-1">
            Followers
          </p>
          {showCount ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="text-4xl md:text-5xl font-black text-white"
            >
              <span className="text-glow">{formatFollowerCount(profile.followerCount)}</span>
            </motion.div>
          ) : (
            <div className="text-4xl md:text-5xl font-black text-gray-600">
              ???
            </div>
          )}
        </div>

        {/* Guess buttons (only on right card when playing) */}
        {!isLeft && !showCount && onGuess && (
          <div className="flex flex-col gap-3 w-full mt-2">
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onGuess('higher')}
              className="btn-higher w-full py-4 rounded-2xl text-white font-bold text-lg tracking-wide shadow-lg"
            >
              HIGHER
              <span className="ml-2 text-xl">↑</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04, y: 2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onGuess('lower')}
              className="btn-lower w-full py-4 rounded-2xl text-white font-bold text-lg tracking-wide shadow-lg"
            >
              LOWER
              <span className="ml-2 text-xl">↓</span>
            </motion.button>
          </div>
        )}

        {/* Reveal result (right card) */}
        {!isLeft && isRevealing && isCorrect !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-center gap-2 text-xl font-bold px-4 py-2 rounded-xl ${
              isCorrect
                ? 'text-green-400 bg-green-500/10'
                : 'text-red-400 bg-red-500/10'
            }`}
          >
            {isCorrect ? '✓ Correct!' : '✗ Wrong!'}
          </motion.div>
        )}
      </div>
    </div>
  );
}
