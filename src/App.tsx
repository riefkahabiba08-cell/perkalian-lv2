/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { LevelMap } from './components/LevelMap';
import { PracticeStage } from './components/PracticeStage';
import { TopNav } from './components/TopNav';
import { LevelId } from './data/curriculum';
import { useProgress } from './hooks/useProgress';
import { soundFX } from './utils/sound';

export default function App() {
  const {
    progress,
    totalStars,
    maxStars,
    isLevelUnlocked,
    isLevelCompleted,
    recordLevelStars,
    toggleSound,
    resetProgress,
    highestUnlockedLevel,
  } = useProgress();

  const [activeLevel, setActiveLevel] = useState<LevelId | null>(null);
  const [showResetModal, setShowResetModal] = useState(false);

  const handleGoHome = () => {
    soundFX.playTap();
    setActiveLevel(null);
  };

  const handleJumpToGuide = () => {
    setActiveLevel(null);
    requestAnimationFrame(() => {
      const el = document.getElementById('metode-gasing');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAFF] text-slate-900">
      <TopNav
        totalStars={totalStars}
        maxStars={maxStars}
        soundEnabled={progress.soundEnabled}
        onToggleSound={toggleSound}
        onGoHome={handleGoHome}
        onJumpToGuide={handleJumpToGuide}
        onRequestReset={() => setShowResetModal(true)}
        isPracticing={activeLevel !== null}
      />

      <div className="flex-1">
        {activeLevel === null ? (
          <LevelMap
            starsByLevel={progress.starsByLevel}
            totalStars={totalStars}
            highestUnlockedLevel={highestUnlockedLevel}
            isLevelUnlocked={isLevelUnlocked}
            isLevelCompleted={isLevelCompleted}
            onSelectLevel={(id) => setActiveLevel(id)}
            onRequestReset={() => setShowResetModal(true)}
          />
        ) : (
          <PracticeStage
            levelId={activeLevel}
            onExitToMap={() => setActiveLevel(null)}
            onRecordStars={recordLevelStars}
            onGoNextLevel={(nextLvl) => setActiveLevel(nextLvl)}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white/80 py-5 px-4 sm:px-6 mt-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Perkalian GASING · Gampang, Asyik, Menyenangkan</span>
          <span>6 Level · 60 Bintang Penguasaan Perkalian</span>
        </div>
      </footer>

      {/* Reset Progress Confirmation Modal */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-lg">
            <h2
              id="reset-dialog-title"
              className="font-display text-xl font-bold text-slate-900"
            >
              Reset Semua Bintang?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Semua progres bintang di Level 1–6 akan kembali ke 0 dan Level 2–6 akan
              terkunci kembali.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setActiveLevel(null);
                  setShowResetModal(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold cursor-pointer"
              >
                Ya, Reset Progres
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
