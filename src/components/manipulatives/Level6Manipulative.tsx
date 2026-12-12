import React from 'react';
import { MathQuestion } from '../../data/curriculum';

interface Props {
  question: MathQuestion;
  showHint: boolean;
}

export const Level6Manipulative: React.FC<Props> = ({ question, showHint }) => {
  const { a, b, answer } = question;
  const tensDigit = Math.floor(a / 10);
  const tensValue = tensDigit * 10;
  const onesValue = a % 10;
  const tensProduct = tensValue * b;
  const onesProduct = onesValue * b;

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      {/* Color-coded place value breakdown */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm font-semibold">
        <span className="text-sky-700">
          Puluhan: <strong className="font-math text-base">{tensValue}</strong>
        </span>
        <span className="text-slate-300">+</span>
        <span className="text-emerald-700">
          Satuan: <strong className="font-math text-base">{onesValue}</strong>
        </span>
        <span className="text-slate-300">×</span>
        <span className="text-slate-700">
          Pengali: <strong className="font-math text-base">{b}</strong>
        </span>
      </div>

      {/* Visual rows showing b groups of (Tens in Blue + Ones in Green) */}
      <div className="flex flex-col gap-2 w-full max-w-md">
        {Array.from({ length: b }, (_, rowIdx) => (
          <div
            key={rowIdx}
            className="flex items-center justify-between gap-2 rounded-xl bg-white border border-slate-200 px-3 py-2 shadow-2xs"
          >
            <span className="text-xs font-semibold text-slate-400 font-math shrink-0">
              #{rowIdx + 1}
            </span>
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              {/* Tens blocks (Blue) */}
              {Array.from({ length: tensDigit }, (_, tIdx) => (
                <div
                  key={`t-${tIdx}`}
                  className="px-2 py-1 rounded bg-sky-500 border border-sky-600 text-white font-math text-xs font-bold"
                >
                  10
                </div>
              ))}
              <span className="text-slate-300 font-bold mx-0.5">+</span>
              {/* Ones blocks (Green) */}
              {Array.from({ length: onesValue }, (_, oIdx) => (
                <div
                  key={`o-${oIdx}`}
                  className="w-5 h-6 rounded bg-emerald-500 border border-emerald-600 text-white font-math text-[11px] font-bold flex items-center justify-center"
                >
                  1
                </div>
              ))}
            </div>
            <span className="text-xs font-math font-bold text-slate-600 shrink-0">
              {a}
            </span>
          </div>
        ))}
      </div>

      {showHint && (
        <div className="w-full max-w-md rounded-xl bg-teal-50 border border-teal-200 px-4 py-3 text-left space-y-1.5">
          <p className="text-xs font-semibold text-teal-800">
            {question.hintTitle}
          </p>
          <div className="font-math text-sm sm:text-base font-bold space-y-1">
            <div className="text-sky-700">
              Langkah 1 (Puluhan): {tensValue} × {b} = {tensProduct}
            </div>
            <div className="text-emerald-700">
              Langkah 2 (Satuan): {onesValue} × {b} = {onesProduct}
            </div>
            <div className="text-teal-950 pt-1 border-t border-teal-200">
              Langkah 3 (Gabung): {tensProduct} + {onesProduct} = {answer}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
