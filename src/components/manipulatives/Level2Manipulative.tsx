import React from 'react';
import { MathQuestion } from '../../data/curriculum';

interface Props {
  question: MathQuestion;
  showHint: boolean;
}

function StickBundle({ count, color }: { count: 5 | 10; color: 'emerald' | 'amber' }) {
  const sticks = Array.from({ length: count }, (_, i) => i);
  const fill = color === 'emerald' ? '#10B981' : '#F59E0B';
  const stroke = color === 'emerald' ? '#047857' : '#B45309';

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative flex items-end justify-center gap-1 px-2.5 py-2 rounded-xl bg-white border border-slate-200 shadow-xs">
        {sticks.map((s) => (
          <div
            key={s}
            className="w-1.5 sm:w-2 h-10 sm:h-12 rounded-full"
            style={{ backgroundColor: fill, border: `1px solid ${stroke}` }}
          />
        ))}
        {/* Rubber band tying the bundle */}
        <div className="absolute left-1 right-1 top-1/2 -translate-y-1/2 h-2 rounded-full bg-rose-500/85 border border-rose-700/40 pointer-events-none" />
      </div>
    </div>
  );
}

export const Level2Manipulative: React.FC<Props> = ({ question, showHint }) => {
  const { b, answer, patternType = 2 } = question;

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      {patternType === 1 && (
        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-wrap justify-center gap-1.5 p-3 rounded-xl bg-white border border-emerald-200 shadow-xs">
            {Array.from({ length: b }, (_, i) => (
              <div
                key={i}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-500 border border-emerald-600 flex items-center justify-center text-white font-math font-bold text-xs"
              >
                {i + 1}
              </div>
            ))}
          </div>
          <span className="text-xs font-medium text-slate-500">
            1 kelompok berisi {b} balok
          </span>
        </div>
      )}

      {patternType === 2 && (
        <div className="flex flex-col items-center gap-2.5 w-full max-w-md">
          {[0, 1].map((row) => (
            <div key={row} className="flex items-center gap-2 w-full justify-center">
              <span className="text-xs font-semibold text-slate-500 w-14 text-right shrink-0">
                Baris {row + 1}
              </span>
              <div className="flex flex-wrap justify-center gap-1.5 p-2 rounded-xl bg-white border border-slate-200">
                {Array.from({ length: b }, (_, col) => (
                  <div
                    key={col}
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-md border flex items-center justify-center text-white font-math text-xs font-bold ${
                      row === 0
                        ? 'bg-sky-500 border-sky-600'
                        : 'bg-emerald-500 border-emerald-600'
                    }`}
                  >
                    {col + 1}
                  </div>
                ))}
              </div>
              {showHint && (
                <span className="font-math font-bold text-sm text-emerald-700 w-8 shrink-0">
                  = {b}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {patternType === 5 && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {Array.from({ length: b }, (_, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <StickBundle count={5} color="emerald" />
              <span className="font-math text-xs font-bold text-emerald-700">
                {showHint ? (idx + 1) * 5 : '5 stik'}
              </span>
            </div>
          ))}
        </div>
      )}

      {patternType === 10 && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {Array.from({ length: b }, (_, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <StickBundle count={10} color="amber" />
              <span className="font-math text-xs font-bold text-amber-700">
                {showHint ? (idx + 1) * 10 : '10 stik'}
              </span>
            </div>
          ))}
        </div>
      )}

      {showHint && (
        <div className="w-full max-w-md rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-center">
          <p className="text-xs font-semibold text-emerald-700 mb-1">
            {question.hintTitle}
          </p>
          <p className="font-math text-base sm:text-lg font-bold text-emerald-950">
            {question.hintSummary}
          </p>
        </div>
      )}
    </div>
  );
};
