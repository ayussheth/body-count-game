import { useState, useCallback, useEffect } from 'react';
import { Profile, shuffleProfiles } from './profiles';

export type GameState = 'idle' | 'playing' | 'revealing' | 'gameover';
export type GuessDirection = 'higher' | 'lower';

interface GameSnapshot {
  leftProfile: Profile;
  rightProfile: Profile;
}

interface UseGameReturn {
  gameState: GameState;
  currentPair: GameSnapshot | null;
  score: number;
  highScore: number;
  isCorrect: boolean | null;
  startGame: () => void;
  makeGuess: (direction: GuessDirection) => void;
  nextRound: () => void;
}

const LOCAL_STORAGE_KEY = 'bodycount_highscore';

export function useGame(): UseGameReturn {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [deck, setDeck] = useState<Profile[]>([]);
  const [deckIndex, setDeckIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [currentPair, setCurrentPair] = useState<GameSnapshot | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Load high score from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      setHighScore(parseInt(stored, 10));
    }
  }, []);

  const startGame = useCallback(() => {
    const shuffled = shuffleProfiles();
    setDeck(shuffled);
    setDeckIndex(2);
    setScore(0);
    setIsCorrect(null);
    setCurrentPair({
      leftProfile: shuffled[0],
      rightProfile: shuffled[1],
    });
    setGameState('playing');
  }, []);

  const makeGuess = useCallback(
    (direction: GuessDirection) => {
      if (!currentPair || gameState !== 'playing') return;

      const { leftProfile, rightProfile } = currentPair;
      const left = leftProfile.followerCount;
      const right = rightProfile.followerCount;

      let correct = false;
      if (direction === 'higher') {
        correct = right >= left;
      } else {
        correct = right <= left;
      }

      setIsCorrect(correct);
      setGameState('revealing');

      if (correct) {
        setScore((prev) => prev + 1);
      }
    },
    [currentPair, gameState]
  );

  const nextRound = useCallback(() => {
    if (!currentPair) return;

    if (isCorrect === false) {
      // Game over
      setScore((prev) => {
        const finalScore = prev;
        setHighScore((hs) => {
          const newHs = Math.max(hs, finalScore);
          localStorage.setItem(LOCAL_STORAGE_KEY, newHs.toString());
          return newHs;
        });
        return finalScore;
      });
      setGameState('gameover');
      return;
    }

    // Advance deck
    if (deckIndex >= deck.length) {
      // Ran out of profiles — reshuffle
      const reshuffled = shuffleProfiles();
      setDeck(reshuffled);
      setDeckIndex(1);
      setCurrentPair({
        leftProfile: currentPair.rightProfile,
        rightProfile: reshuffled[0],
      });
    } else {
      setCurrentPair({
        leftProfile: currentPair.rightProfile,
        rightProfile: deck[deckIndex],
      });
      setDeckIndex((i) => i + 1);
    }

    setIsCorrect(null);
    setGameState('playing');
  }, [currentPair, isCorrect, deck, deckIndex]);

  return {
    gameState,
    currentPair,
    score,
    highScore,
    isCorrect,
    startGame,
    makeGuess,
    nextRound,
  };
}
