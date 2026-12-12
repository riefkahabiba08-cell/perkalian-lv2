import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Delete,
  Lightbulb,
  PartyPopper,
  RotateCcw,
  Star,
} from 'lucide-react';
import {
  LEVELS,
  LevelId,
  MathQuestion,
  QUESTIONS_PER_LEVEL,
  generateLevelQuestions,
} from '../data/curriculum';
import { soundFX } from '../utils/sound';
import { Level1Manipulative } from './manipulatives/Level1Manipulative';
import { Level2Manipulative } from './manipulatives/Level2Manipulative';
import { Level3Manipulative } from './manipulatives/Level3Manipulative';
import { Level4Manipulative } from './manipulatives/Level4Manipulative';
import { Level5Manipulative } from './manipulatives/Level5Manipulative';
import { Level6Manipulative } from './manipulatives/Level6Manipulative';

interface PracticeStageProps {
  levelId: LevelId;
  onExitToMap: () => void;
  onRecordStars: (levelId: LevelId, stars: number) => void;
  onGoNextLevel: (nextLevel: LevelId) => void;
}

const PRAISE_MESSAGES = [
  'Hebat sekali!',
  'Benar! Pintar!',
  'Luar biasa!',
  'Tepat sekali!',
  'Mantap, lanjut terus!',
];

export const PracticeStage: React.FC<PracticeStageProps> = ({
  levelId,
  onExitToMap,
  onRecordStars,
  onGoNextLevel,
}) => {
  const levelMeta = useMemo(
    () => LEVELS.find((l) => l.id === levelId) ?? LEVELS[0],
    [levelId]
  );

  const [questions, setQuestions] = useState<MathQuestion[]>(() =>
    generateLevelQuestions(levelId)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [earnedStars, setEarnedStars] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [praiseText, setPraiseText] = useState(PRAISE_MESSAGES[0]);
  const [mistakesOnCurrent, setMistakesOnCurrent] = useState(false);
  const [firstTryCount, setFirstTryCount] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  // Reset session when levelId changes
  useEffect(() => {
    setQuestions(generateLevelQuestions(levelId));
    setCurrentIndex(0);
    setEarnedStars(0);
    setInputValue('');
    setShowHint(false);
    setFeedback('idle');
    setMistakesOnCurrent(false);
    setFirstTryCount(0);
    setIsCompleted(false);
  }, [levelId]);

  const currentQuestion = questions[currentIndex];

  const handleDigit = useCallback(
    (digit: string) => {
      if (feedback === 'correct' || isCompleted) return;
      soundFX.playTap();
      setFeedback('idle');
      setInputValue((prev) => {
        if (prev.length >= 4) return prev;
        if (prev === '0') return digit;
        return prev + digit;
      });
    },
    [feedback, isCompleted]
  );

  const handleDelete = useCallback(() => {
    if (feedback === 'correct' || isCompleted) return;
    soundFX.playDelete();
    setFeedback('idle');
    setInputValue((prev) => prev.slice(0, -1));
  }, [feedback, isCompleted]);

  const handleNextQuestion = useCallback(() => {
    soundFX.playTap();
    if (currentIndex + 1 >= QUESTIONS_PER_LEVEL) {
      soundFX.playLevelComplete();
      setIsCompleted(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setInputValue('');
    setShowHint(false);
    setFeedback('idle');
    setMistakesOnCurrent(false);
  }, [currentIndex]);

  const handleSubmit = useCallback(() => {
    if (isCompleted) return;
    if (feedback === 'correct') {
      handleNextQuestion();
      return;
    }
    if (!inputValue.trim()) return;

    const numericAnswer = Number(inputValue);
    if (numericAnswer === currentQuestion.answer) {
      soundFX.playCorrect();
      const nextStars = Math.max(earnedStars, currentIndex + 1);
      setEarnedStars(nextStars);
      onRecordStars(levelId, nextStars);
      if (!mistakesOnCurrent) {
        setFirstTryCount((c) => c + 1);
      }
      setPraiseText(
        PRAISE_MESSAGES[currentIndex % PRAISE_MESSAGES.length]
      );
      setFeedback('correct');
    } else {
      soundFX.playWrong();
      setMistakesOnCurrent(true);
      setFeedback('wrong');
      setInputValue('');
    }
  }, [
    currentIndex,
    currentQuestion,
    earnedStars,
    feedback,
    handleNextQuestion,
    inputValue,
    isCompleted,
    levelId,
    mistakesOnCurrent,
    onRecordStars,
  ]);

  // Physical keyboard support for laptop users
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleDelete();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDelete, handleDigit, handleSubmit]);

  const handleRestartLevel = () => {
    soundFX.playTap();
    setQuestions(generateLevelQuestions(levelId));
    setCurrentIndex(0);
    setEarnedStars(0);
    setInputValue('');
    setShowHint(false);
    setFeedback('idle');
    setMistakesOnCurrent(false);
    setFirstTryCount(0);
    setIsCompleted(false);
  };

  const renderManipulative = () => {
    switch (levelId) {
      case 1:
        return <Level1Manipulative question={currentQuestion} showHint={showHint} />;
      case 2:
        return <Level2Manipulative question={currentQuestion} showHint={showHint} />;
      case 3:
        return <Level3Manipulative question={currentQuestion} showHint={showHint} />;
      case 4:
        return <Level4Manipulative question={currentQuestion} showHint={showHint} />;
      case 5:
        return <Level5Manipulative question={currentQuestion} showHint={showHint} />;
      case 6:
        return <Level6Manipulative question={currentQuestion} showHint={showHint} />;
    }
  };

  // Level 6 color-coded equation helper (Tens = Blue, Ones = Green)
  const renderEquation = () => {
    if (levelId === 6) {
      const tensDigit = Math.floor(currentQuestion.a / 10);
      const onesDigit = currentQuestion.a % 10;
      return (
        <div className="flex items-center justify-center gap-2 sm:gap-3 font-math text-4xl sm:text-5xl font-bold tracking-tight tabular-nums">
          <span>
            <span className="text-sky-600">{tensDigit}</span>
            <span className="text-emerald-600">{onesDigit}</span>
          </span>
          <span className="text-slate-400">×</span>
          <span className="text-slate-900">{currentQuestion.b}</span>
          <span className="text-slate-400">=</span>
          <span className="text-teal-700">
            {feedback === 'correct' ? currentQuestion.answer : inputValue || '?'}
          </span>
        </div>
      );
    }

    return (
      <div className="flex items-center justify-center gap-2.5 sm:gap-4 font-math text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 tabular-nums">
        <span>{currentQuestion.a}</span>
        <span className="text-slate-400">×</span>
        <span>{currentQuestion.b}</span>
        <span className="text-slate-400">=</span>
        <span className={levelMeta.textClass}>
          {feedback === 'correct' ? currentQuestion.answer : inputValue || '?'}
        </span>
      </div>
    );
  };

  if (isCompleted) {
    const hasNextLevel = levelId < 6;
    const nextLevelId = (levelId + 1) as LevelId;

    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 text-center space-y-6 shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-500 flex items-center justify-center mx-auto">
            <PartyPopper className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-bold text-emerald-700">
              Level {levelId} Selesai · 10 Bintang Diraih!
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-balance">
              {hasNextLevel
                ? `Hebat! Level ${nextLevelId} Sekarang Terbuka!`
                : 'Selamat! Kamu Menaklukkan Semua 6 Level GASING!'}
            </h1>
            <p className="text-slate-600 max-w-lg mx-auto">
              Kamu menjawab <strong>{QUESTIONS_PER_LEVEL} soal</strong> dengan benar (
              <strong>{firstTryCount}</strong> tepat di percobaan pertama).
            </p>
          </div>

          <div className="flex items-center justify-center gap-1.5 py-2">
            {Array.from({ length: QUESTIONS_PER_LEVEL }, (_, i) => (
              <Star
                key={i}
                className="w-7 h-7 sm:w-8 sm:h-8 text-amber-500 fill-amber-400"
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {hasNextLevel && (
              <button
                type="button"
                onClick={() => {
                  soundFX.playTap();
                  onGoNextLevel(nextLevelId);
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-base cursor-pointer"
              >
                <span>Lanjut ke Level {nextLevelId}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}

            <button
              type="button"
              onClick={handleRestartLevel}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-display font-bold text-base cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Level Ini</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playTap();
                onExitToMap();
              }}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-display font-bold text-base cursor-pointer"
            >
              <span>Kembali ke Peta</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-7 space-y-5">
      {/* Level Header & 10-Star Session Progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-slate-200 px-4 sm:px-6 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              soundFX.playTap();
              onExitToMap();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors shrink-0 cursor-pointer min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Peta</span>
          </button>

          <div className="min-w-0">
            <p className={`text-xs font-bold ${levelMeta.textClass}`}>
              Level {levelMeta.id} · Soal {currentIndex + 1} dari {QUESTIONS_PER_LEVEL}
            </p>
            <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900 truncate">
              {levelMeta.title}
            </h1>
          </div>
        </div>

        {/* 10 Star Progress Strip */}
        <div
          className="flex items-center gap-1 sm:gap-1.5 shrink-0"
          aria-label={`Progres sesi: ${earnedStars} dari ${QUESTIONS_PER_LEVEL} bintang`}
        >
          {Array.from({ length: QUESTIONS_PER_LEVEL }, (_, i) => {
            const filled = i < earnedStars;
            return (
              <Star
                key={i}
                className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform ${
                  filled
                    ? 'text-amber-500 fill-amber-400 scale-105'
                    : 'text-slate-200'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Two-Zone Educational Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Left Zone (60% / 7 cols): Question & Visual Manipulative Stage */}
        <section className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 space-y-6 shadow-xs">
          {/* Question Equation Header */}
          <div className="text-center space-y-2 pb-4 border-b border-slate-100">
            <p className="text-xs font-semibold text-slate-500">
              {levelMeta.gasingPrinciple}
            </p>
            {renderEquation()}
          </div>

          {/* Dynamic Visual Manipulative */}
          <div className="min-h-[210px] sm:min-h-[240px] flex flex-col items-center justify-center rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 sm:p-5">
            {renderManipulative()}
          </div>

          {/* Bantuan Hitung Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                soundFX.playHint();
                setShowHint((prev) => !prev);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer min-h-[44px] ${
                showHint
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200'
              }`}
            >
              <Lightbulb className="w-4 h-4 shrink-0" />
              <span>{showHint ? 'Sembunyikan Bantuan Hitung' : 'Bantuan Hitung'}</span>
            </button>

            <span className="text-xs font-medium text-slate-500">
              {levelMeta.manipulativeLabel}
            </span>
          </div>
        </section>

        {/* Right Zone (40% / 5 cols): Answer Box, Feedback & Large Tactile Keypad */}
        <section className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
          {/* Answer Display Box */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700 text-center">
              Ketik atau Tekan Jawabanmu
            </label>
            <div
              className={`min-h-[72px] rounded-2xl border-2 flex items-center justify-center px-4 font-math text-4xl font-bold tabular-nums transition-colors ${
                feedback === 'correct'
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                  : feedback === 'wrong'
                  ? 'bg-amber-50 border-amber-400 text-amber-800'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
              aria-live="polite"
            >
              {feedback === 'correct'
                ? currentQuestion.answer
                : inputValue || <span className="text-slate-300">?</span>}
            </div>
          </div>

          {/* Feedback Banner */}
          {feedback === 'correct' && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-2.5 text-emerald-900">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="text-sm">
                <p className="font-bold">{praiseText}</p>
                <p className="text-xs text-emerald-700 font-math">
                  {currentQuestion.a} × {currentQuestion.b} = {currentQuestion.answer}
                </p>
              </div>
            </div>
          )}

          {feedback === 'wrong' && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
              <p className="font-bold">Hampir tepat! Coba lagi ya.</p>
              <p className="text-xs text-amber-800 mt-0.5">
                Klik tombol <strong>Bantuan Hitung</strong> untuk melihat langkah mudahnya.
              </p>
            </div>
          )}

          {/* Large Child-Friendly Number Keypad */}
          {feedback === 'correct' ? (
            <button
              type="button"
              onClick={handleNextQuestion}
              className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-[0.98] cursor-pointer min-h-[60px]"
            >
              <span>
                {currentIndex + 1 >= QUESTIONS_PER_LEVEL
                  ? 'Lihat Hasil & Bintang!'
                  : 'Soal Berikutnya'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2.5">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handleDigit(digit)}
                    className="min-h-[56px] sm:min-h-[60px] rounded-2xl bg-slate-50 hover:bg-sky-50 active:bg-sky-100 border border-slate-200 border-b-4 border-b-slate-300 font-math text-2xl font-bold text-slate-900 transition-transform active:translate-y-0.5 cursor-pointer select-none"
                  >
                    {digit}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={handleDelete}
                  aria-label="Hapus angka"
                  className="min-h-[56px] sm:min-h-[60px] rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 border-b-4 border-b-rose-300 text-rose-700 font-display font-bold text-base flex items-center justify-center gap-1 transition-transform active:translate-y-0.5 cursor-pointer select-none"
                >
                  <Delete className="w-5 h-5" />
                  <span>Hapus</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDigit('0')}
                  className="min-h-[56px] sm:min-h-[60px] rounded-2xl bg-slate-50 hover:bg-sky-50 active:bg-sky-100 border border-slate-200 border-b-4 border-b-slate-300 font-math text-2xl font-bold text-slate-900 transition-transform active:translate-y-0.5 cursor-pointer select-none"
                >
                  0
                </button>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!inputValue}
                  className={`min-h-[56px] sm:min-h-[60px] rounded-2xl font-display font-bold text-base sm:text-lg border-b-4 transition-transform active:translate-y-0.5 cursor-pointer select-none ${
                    inputValue
                      ? 'bg-sky-600 hover:bg-sky-700 border-sky-800 text-white'
                      : 'bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Jawab ✓
                </button>
              </div>
              <p className="hidden sm:block text-center text-xs text-slate-400">
                Kamu juga bisa mengetik angka langsung dari keyboard dan menekan Enter.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
