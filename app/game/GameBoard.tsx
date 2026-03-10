'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from '@/lib/useGame';
import { ProfileCard } from '@/components/ProfileCard';
import { VSDivider } from '@/components/VSdivider';
import { GameOverScreen } from '@/components/GameOverScreen';
import { StartScreen } from '@/components/StartScreen';
import { ParticleBackground } from '@/components/ParticleBackground';
import { Navbar } from '@/components/Navbar';

export function GameBoard() {
  const { gameState, currentPair, score, highScore, isCorrect, startGame, makeGuess, nextRound } =
    useGame();
  const [prevScore, setPrevScore] = useState(0);
  const [scorePulse, setScorePulse] = useState(false);

  // Trigger score pulse animation when score increases
  useEffect(() => {
    if (score > prevScore && gameState === 'revealing') {
      setScorePulse(true);
      setPrevScore(score);
      const t = setTimeout(() => setScorePulse(false), 500);
      return () => clearTimeout(t);
    }
  }, [score, prevScore, gameState]);

  // Auto-advance after reveal
  useEffect(() => {
    if (gameState === 'revealing') {
      const delay = isCorrect ? 1400 : 1800;
      const t = setTimeout(() => {
        nextRound();
      }, delay);
      return () => clearTimeout(t);
    }
  }, [gameState, isCorrect, nextRound]);

  if (gameState === 'idle') {
    return (
      <>
        <ParticleBackground />
        <StartScreen highScore={highScore} onStart={startGame} />
      </>
    );
  }

  if (gameState === 'gameover') {
    return (
      <>
        <ParticleBackground />
        <Navbar />
        <GameOverScreen score={score} highScore={highScore} onPlayAgain={startGame} />
      </>
    );
  }

  if (!currentPair) return null;

  const { leftProfile, rightProfile } = currentPair;
  const isRevealing = gameState === 'revealing';

  return (
    <div className="min-h-screen bg-[#0A0B0D] overflow-hidden relative">
      <ParticleBackground />
      <Navbar />

      {/* Mobile score bar */}
      <div className="md:hidden fixed top-16 left-0 right-0 z-40 flex items-center justify-between px-4 py-2 glass border-b border-white/5">
        <span className="text-gray-400 text-xs uppercase tracking-widest">Score</span>
        <motion.span
          key={score}
          animate={scorePulse ? { scale: [1, 1.5, 1], color: ['#fff', '#00e676', '#fff'] } : {}}
          transition={{ duration: 0.4 }}
          className="text-white font-black text-xl"
        >
          {score}
        </motion.span>
        <span className="text-gray-600 text-xs">Best: {highScore}</span>
      </div>

      {/* Main game area */}
      <div className="flex flex-col md:flex-row h-screen pt-12 md:pt-0">
        {/* Left profile */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={leftProfile.handle + '-left'}
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="flex-1 border-r border-white/5 relative"
          >
            <ProfileCard
              profile={leftProfile}
              showCount={true}
              isLeft={true}
            />
          </motion.div>
        </AnimatePresence>

        {/* VS Divider (desktop) */}
        <VSDivider score={score} scorePulse={scorePulse} />

        {/* Right profile */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={rightProfile.handle + '-right'}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="flex-1 relative"
          >
            <ProfileCard
              profile={rightProfile}
              showCount={isRevealing}
              isLeft={false}
              onGuess={makeGuess}
              isRevealing={isRevealing}
              isCorrect={isCorrect}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full screen result flash */}
      <AnimatePresence>
        {isRevealing && isCorrect !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className={`fixed inset-0 pointer-events-none z-50 ${
              isCorrect ? 'bg-green-500/5' : 'bg-red-500/8'
            }`}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
