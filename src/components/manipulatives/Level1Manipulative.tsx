import React from 'react';
import { MathQuestion } from '../../data/curriculum';

interface Props {
  question: MathQuestion;
  showHint: boolean;
}

function AppleSvg({ index }: { index: number }) {
  return (
    <svg
      key={index}
      viewBox="0 0 36 36"
      className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-xs shrink-0"
      aria-hidden="true"
    >
      {/* Leaf */}
      <path
        d="M19 9 C22 4, 27 5, 25 10 C23 11, 20 11, 19 9 Z"
        fill="#22C55E"
      />
      {/* Stem */}
      <path
        d="M18 11 C18 8, 17 6, 15 5"
        stroke="#78350F"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Apple Body */}
      <path
        d="M18 12 C13 10, 7 13, 7 20 C7 27, 12 32, 16 31.5 C17.3 31.3, 18 30.8, 18 30.8 C18 30.8, 18.7 31.3, 20 31.5 C24 32, 29 27, 29 20 C29 13, 23 10, 18 12 Z"
        fill="#EF4444"
      />
      {/* Highlight */}
      <ellipse cx="12.5" cy="17.5" rx="2" ry="3.5" transform="rotate(-18 12.5 17.5)" fill="#FCA5A5" opacity="0.7" />
    </svg>
  );
}

export const Level1Manipulative: React.FC<Props> = ({ question, showHint }) => {
  const { a, b, answer } = question;
  const plates = Array.from({ length: a }, (_, i) => i);
  const apples = Array.from({ length: b }, (_, i) => i);

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full">
        {plates.map((plateIdx) => (
          <div key={plateIdx} className="flex flex-col items-center gap-2">
            {/* Plate / Basket */}
            <div className="relative flex flex-col items-center justify-center rounded-full bg-white border-4 border-sky-200 shadow-sm px-4 py-3 min-w-[104px] min-h-[104px] sm:min-w-[120px] sm:min-h-[120px]">
              <div className="absolute inset-1.5 rounded-full border border-dashed border-sky-100 pointer-events-none" />
              <div
                className="relative z-10 grid gap-1 place-items-center"
                style={{
                  gridTemplateColumns: `repeat(${b <= 2 ? b : b <= 4 ? 2 : 3}, minmax(0, 1fr))`,
                }}
              >
                {apples.map((appleIdx) => (
                  <AppleSvg key={appleIdx} index={appleIdx} />
                ))}
              </div>
            </div>

            {/* Repeated Addition Label under plate when Bantuan Hitung is active */}
            {showHint ? (
              <div className="flex items-center gap-1.5 font-math font-bold text-sky-700 text-base sm:text-lg">
                <span>{b}</span>
                {plateIdx < a - 1 && <span className="text-slate-400">+</span>}
              </div>
            ) : (
              <span className="text-xs font-medium text-slate-500">
                Piring {plateIdx + 1}
              </span>
            )}
          </div>
        ))}
      </div>

      {showHint && (
        <div className="w-full max-w-md rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-center">
          <p className="text-xs font-semibold text-sky-700 mb-1">
            {question.hintTitle}
          </p>
          <p className="font-math text-lg sm:text-xl font-bold text-sky-900">
            {Array(a).fill(b).join(' + ')} = {answer}
          </p>
        </div>
      )}
    </div>
  );
};
