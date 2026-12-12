import React from 'react';
import { MathQuestion } from '../../data/curriculum';

interface Props {
  question: MathQuestion;
  showHint: boolean;
}

export const Level5Manipulative: React.FC<Props> = ({ question, showHint }) => {
  const { a, b, answer } = question;
  const tensDigit = Math.floor(a / 10);
  const frontProduct = tensDigit * b;

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      {/* b groups, each showing tensDigit bundles of 10 */}
      <div className="flex flex-wrap items-center justify-center gap-3 w-full">
        {Array.from({ length: b }, (_, grpIdx) => (
          <div
            key={grpIdx}
            className="flex flex-col items-center gap-1.5 rounded-xl bg-white border border-orange-200 px-3 py-2.5 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-center gap-1 max-w-[140px]">
              {Array.from({ length: tensDigit }, (_, tIdx) => (
                <div
                  key={tIdx}
                  className="w-6 h-8 sm:w-7 sm:h-9 rounded-md bg-orange-500 border border-orange-600 text-white font-math text-xs font-bold flex items-center justify-center shadow-2xs"
                  title="1 ikat puluhan (10)"
                >
                  10
                </div>
              ))}
            </div>
            <span className="text-[11px] font-semibold text-slate-500 font-math">
              {tensDigit} puluhan ({a})
            </span>
          </div>
        ))}
      </div>

      {showHint && (
        <div className="w-full max-w-md rounded-xl bg-orange-50 border border-orange-200 px-4 py-3 text-center">
          <p className="text-xs font-semibold text-orange-800 mb-2">
            {question.hintTitle}
          </p>
          <div className="flex flex-col gap-1.5 font-math font-bold text-base sm:text-lg">
            <div className="text-sky-700">
              1) Angka depan: {tensDigit} × {b} = {frontProduct}
            </div>
            <div className="text-orange-900">
              2) Tambah 0 dari puluhan: <span className="text-sky-700">{frontProduct}</span>
              <span className="text-amber-600 underline decoration-2">0</span> = {answer}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
