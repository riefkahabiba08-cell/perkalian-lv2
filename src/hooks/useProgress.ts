import { useCallback, useEffect, useState } from 'react';
import { LevelId, QUESTIONS_PER_LEVEL, TOTAL_STARS } from '../data/curriculum';
import { soundFX } from '../utils/sound';

const STORAGE_KEY = 'gasing_perkalian_progress_v1';

export interface ProgressState {
  starsByLevel: Record<LevelId, number>;
  soundEnabled: boolean;
}

const DEFAULT_STATE: ProgressState = {
  starsByLevel: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
  },
  soundEnabled: true,
};

function loadInitialProgress(): ProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const stars = { ...DEFAULT_STATE.starsByLevel, ...(parsed.starsByLevel || {}) };
    // Clamp each level between 0 and QUESTIONS_PER_LEVEL
    ([1, 2, 3, 4, 5, 6] as LevelId[]).forEach((lvl) => {
      const val = Number(stars[lvl]);
      stars[lvl] = Number.isFinite(val)
        ? Math.max(0, Math.min(QUESTIONS_PER_LEVEL, Math.floor(val)))
        : 0;
    });
    return {
      starsByLevel: stars,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadInitialProgress);

  useEffect(() => {
    soundFX.setEnabled(progress.soundEnabled);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const totalStars = ([1, 2, 3, 4, 5, 6] as LevelId[]).reduce(
    (sum, lvl) => sum + (progress.starsByLevel[lvl] || 0),
    0
  );

  const isLevelUnlocked = useCallback(
    (levelId: LevelId): boolean => {
      if (levelId === 1) return true;
      const prevLevel = (levelId - 1) as LevelId;
      return (progress.starsByLevel[prevLevel] || 0) >= QUESTIONS_PER_LEVEL;
    },
    [progress.starsByLevel]
  );

  const isLevelCompleted = useCallback(
    (levelId: LevelId): boolean => {
      return (progress.starsByLevel[levelId] || 0) >= QUESTIONS_PER_LEVEL;
    },
    [progress.starsByLevel]
  );

  const recordLevelStars = useCallback((levelId: LevelId, earnedStars: number) => {
    setProgress((prev) => {
      const current = prev.starsByLevel[levelId] || 0;
      const nextVal = Math.max(current, Math.min(QUESTIONS_PER_LEVEL, earnedStars));
      if (nextVal === current) return prev;
      return {
        ...prev,
        starsByLevel: {
          ...prev.starsByLevel,
          [levelId]: nextVal,
        },
      };
    });
  }, []);

  const toggleSound = useCallback(() => {
    setProgress((prev) => {
      const nextSound = !prev.soundEnabled;
      soundFX.setEnabled(nextSound);
      if (nextSound) {
        soundFX.playTap();
      }
      return {
        ...prev,
        soundEnabled: nextSound,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({
      ...DEFAULT_STATE,
      soundEnabled: prev.soundEnabled,
    }));
  }, []);

  const highestUnlockedLevel = ([6, 5, 4, 3, 2, 1] as LevelId[]).find((lvl) =>
    isLevelUnlocked(lvl)
  ) ?? 1;

  return {
    progress,
    totalStars,
    maxStars: TOTAL_STARS,
    isLevelUnlocked,
    isLevelCompleted,
    recordLevelStars,
    toggleSound,
    resetProgress,
    highestUnlockedLevel,
  };
}
