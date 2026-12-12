import React, { useState } from 'react';
import {
  Apple,
  ArrowRight,
  Award,
  Blocks,
  CheckCircle2,
  Grid2x2,
  Hand,
  Layers,
  Lock,
  Play,
  RotateCcw,
  Star,
  Zap,
} from 'lucide-react';
import {
  LEVELS,
  LevelId,
  LevelMeta,
  QUESTIONS_PER_LEVEL,
  TOTAL_STARS,
} from '../data/curriculum';
import { soundFX } from '../utils/sound';

interface LevelMapProps {
  starsByLevel: Record<LevelId, number>;
  totalStars: number;
  highestUnlockedLevel: LevelId;
  isLevelUnlocked: (id: LevelId) => boolean;
  isLevelCompleted: (id: LevelId) => boolean;
  onSelectLevel: (id: LevelId) => void;
  onRequestReset: () => void;
}

function LevelIcon({ levelId, className }: { levelId: LevelId; className?: string }) {
  switch (levelId) {
    case 1:
      return <Apple className={className} />;
    case 2:
      return <Blocks className={className} />;
    case 3:
      return <Hand className={className} />;
    case 4:
      return <Grid2x2 className={className} />;
    case 5:
      return <Layers className={className} />;
    case 6:
      return <Zap className={className} />;
  }
}

export const LevelMap: React.FC<LevelMapProps> = ({
  starsByLevel,
  totalStars,
  highestUnlockedLevel,
  isLevelUnlocked,
  isLevelCompleted,
  onSelectLevel,
  onRequestReset,
}) => {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const progressPercent = Math.round((totalStars / TOTAL_STARS) * 100);

  const handleCardClick = (lvl: LevelMeta) => {
    if (!isLevelUnlocked(lvl.id)) {
      soundFX.playWrong();
      setLockedNotice(
        `Level ${lvl.id} masih terkunci. Kumpulkan 10 bintang di Level ${lvl.id - 1} terlebih dahulu.`
      );
      return;
    }
    soundFX.playTap();
    setLockedNotice(null);
    onSelectLevel(lvl.id);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-10 sm:space-y-12">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-sm font-semibold text-sky-700">
              Metode GASING · Prof. Yohanes Surya
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 leading-tight text-balance">
              Belajar Perkalian Jadi Gampang, Asyik, dan Menyenangkan!
            </h1>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
              Taklukkan 6 level berurutan dengan alat peraga visual interaktif—mulai dari
              wadah dan apel, trik 10 jari, hingga menghitung cepat 2 digit dari kiri ke
              kanan.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  soundFX.playTap();
                  onSelectLevel(highestUnlockedLevel);
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-base sm:text-lg shadow-sm transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>
                  {totalStars >= TOTAL_STARS
                    ? 'Latihan Level 6 Lagi'
                    : `Mulai Level ${highestUnlockedLevel}`}
                </span>
              </button>

              <button
                type="button"
                onClick={onRequestReset}
                className="md:hidden inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl border border-slate-200 text-slate-600 hover:text-rose-600 text-sm font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Progres</span>
              </button>
            </div>
          </div>

          {/* Right Mastery Progress Card */}
          <div className="lg:col-span-4 rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-700">
                Koleksi Bintangmu
              </span>
              <Award className="w-5 h-5 text-amber-500" />
            </div>

            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="font-display text-4xl font-bold text-slate-900">
                {totalStars}
              </span>
              <span className="text-slate-500 font-semibold">
                / {TOTAL_STARS} Bintang
              </span>
            </div>

            <div
              className="w-full h-3.5 rounded-full bg-slate-200 overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {totalStars === TOTAL_STARS
                ? 'Luar biasa! Kamu sudah menamatkan seluruh 6 Level Perkalian GASING!'
                : 'Selesaikan 10 soal benar di setiap level untuk membuka level berikutnya.'}
            </p>
          </div>
        </div>
      </section>

      {/* Locked notification banner */}
      {lockedNotice && (
        <div
          role="status"
          className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm font-semibold text-amber-900 flex items-center justify-between gap-4"
        >
          <span>{lockedNotice}</span>
          <button
            type="button"
            onClick={() => setLockedNotice(null)}
            className="text-amber-700 hover:text-amber-950 font-bold text-xs shrink-0 cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Peta 6 Level */}
      <section aria-labelledby="peta-level-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="peta-level-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Peta 6 Level Perkalian
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Pilih level yang sudah terbuka untuk berlatih bersama alat peraga visual.
            </p>
          </div>
          <span className="text-sm font-semibold text-slate-500 tabular-nums">
            10 Bintang per Level
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LEVELS.map((lvl) => {
            const unlocked = isLevelUnlocked(lvl.id);
            const completed = isLevelCompleted(lvl.id);
            const stars = starsByLevel[lvl.id] || 0;

            return (
              <div
                key={lvl.id}
                className={`group flex flex-col justify-between rounded-3xl border p-6 transition-all ${
                  unlocked
                    ? 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                    : 'bg-slate-100/80 border-slate-200/80 opacity-85'
                }`}
              >
                <div className="space-y-4">
                  {/* Top unboxed metadata row */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <span>Level {lvl.id}</span>
                      <span aria-hidden="true">·</span>
                      <span className={unlocked ? lvl.textClass : 'text-slate-500'}>
                        {completed
                          ? 'Selesai'
                          : unlocked
                          ? 'Terbuka'
                          : 'Terkunci'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-sm font-bold tabular-nums text-slate-700">
                      <Star
                        className={`w-4 h-4 ${
                          stars > 0
                            ? 'text-amber-500 fill-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                      <span>
                        {stars}/{QUESTIONS_PER_LEVEL}
                      </span>
                    </div>
                  </div>

                  {/* Icon + Title */}
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
                        unlocked
                          ? `${lvl.softBgClass} ${lvl.borderClass} ${lvl.textClass}`
                          : 'bg-slate-200 border-slate-300 text-slate-500'
                      }`}
                    >
                      {unlocked ? (
                        <LevelIcon levelId={lvl.id} className="w-6 h-6" />
                      ) : (
                        <Lock className="w-5 h-5" />
                      )}
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                        {lvl.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500">
                        {lvl.manipulativeLabel}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lvl.subtitle}
                  </p>
                </div>

                {/* Star strip + Action button */}
                <div className="pt-5 mt-5 border-t border-slate-100 space-y-3">
                  {/* 10 miniature star slots */}
                  <div className="flex items-center justify-between gap-1" aria-hidden="true">
                    {Array.from({ length: QUESTIONS_PER_LEVEL }, (_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < stars
                            ? 'text-amber-500 fill-amber-400'
                            : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCardClick(lvl)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-display font-bold text-sm sm:text-base transition-colors cursor-pointer min-h-[46px] ${
                      unlocked
                        ? lvl.buttonClass
                        : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        {completed && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                        <span>
                          {completed
                            ? 'Latihan Lagi'
                            : stars > 0
                            ? 'Lanjutkan Level'
                            : `Mulai Level ${lvl.id}`}
                        </span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 shrink-0" />
                        <span>Selesaikan Level {lvl.id - 1} dulu</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Metode GASING section */}
      <section
        id="metode-gasing"
        aria-labelledby="metode-gasing-heading"
        className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-1">
          <h2
            id="metode-gasing-heading"
            className="font-display text-2xl font-bold text-slate-900"
          >
            3 Prinsip Belajar Perkalian GASING
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Dirancang agar anak memahami logika bilangan secara alami tanpa stres menghafal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold text-sky-700">
              01. Konkret Sebelum Abstrak
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Anak melihat langsung piring berisi apel, ikatan stik, atau susunan kotak
              sebelum menuliskan angkanya.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold text-emerald-700">
              02. Pola Mudah & Trik Jari
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Perkalian 1, 2, 5, 10 dan perkalian 9 dikuasai lewat pola pengamatan cepat
              sehingga hafalan terasa ringan.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold text-teal-700">
              03. Hitung Kiri ke Kanan
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Saat mengalikan 2 digit, hitung puluhan (biru) lebih dulu lalu gabungkan
              satuannya (hijau) secara mencongak.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};
