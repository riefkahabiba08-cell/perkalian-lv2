import React from 'react';
import { MathQuestion } from '../../data/curriculum';

interface Props {
  question: MathQuestion;
  showHint: boolean;
}

export const Level4Manipulative: React.FC<Props> = ({ question, showHint }) => {
  const { a: rows, b: cols, splitInfo, answer } = question;

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="p-3 sm:p-4 rounded-2xl bg-white border border-violet-200 shadow-xs overflow-x-auto max-w-full">
        <div
          className="grid gap-1.5"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => {
              let bgClass = 'bg-violet-500 border-violet-600';
              let extraGap = '';

              if (showHint && splitInfo) {
                const isPartA =
                  splitInfo.axis === 'cols'
                    ? c < splitInfo.partA
                    : r < splitInfo.partA;
                bgClass = isPartA
                  ? 'bg-sky-500 border-sky-600'
                  : 'bg-emerald-500 border-emerald-600';

                if (splitInfo.axis === 'cols' && c === splitInfo.partA) {
                  extraGap = 'ml-2';
                }
                if (splitInfo.axis === 'rows' && r === splitInfo.partA) {
                  extraGap = 'mt-2';
                }
              }

              return (
                <div
                  key={`${r}-${c}`}
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-md border transition-colors ${bgClass} ${extraGap}`}
                />
              );
            })
          )}
        </div>
      </div>

      <p className="text-xs font-medium text-slate-500">
        Susunan {rows} baris × {cols} kolom
      </p>

      {showHint && splitInfo && (
        <div className="w-full max-w-md rounded-xl bg-violet-50 border border-violet-200 px-4 py-3 text-center">
          <p className="text-xs font-semibold text-violet-800 mb-1.5">
            {question.hintTitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 font-math text-sm sm:text-base font-bold">
            <span className="text-sky-700">
              {splitInfo.axis === 'cols'
                ? `${rows} × ${splitInfo.partA}`
                : `${splitInfo.partA} × ${cols}`}{' '}
              = {splitInfo.productA}
            </span>
            <span className="text-slate-400">+</span>
            <span className="text-emerald-700">
              {splitInfo.axis === 'cols'
                ? `${rows} × ${splitInfo.partB}`
                : `${splitInfo.partB} × ${cols}`}{' '}
              = {splitInfo.productB}
            </span>
            <span className="text-slate-400">=</span>
            <span className="text-violet-900">{answer}</span>
          </div>
        </div>
      )}
    </div>
  );
};
