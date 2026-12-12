import React, { useEffect, useState } from 'react';
import { MathQuestion } from '../../data/curriculum';

interface Props {
  question: MathQuestion;
  showHint: boolean;
}

interface FingerSpec {
  id: number; // 1..10 from left to right
  x: number;
  topY: number;
  baseY: number;
  width: number;
  angle: number;
}

// Anatomical layout: Left hand (fingers 1..5: thumb to pinky) & Right hand (fingers 6..10: pinky to thumb)
const LEFT_FINGERS: FingerSpec[] = [
  { id: 1, x: 42, topY: 96, baseY: 162, width: 24, angle: -24 },
  { id: 2, x: 76, topY: 42, baseY: 132, width: 22, angle: -8 },
  { id: 3, x: 108, topY: 26, baseY: 126, width: 22, angle: -2 },
  { id: 4, x: 140, topY: 36, baseY: 130, width: 21, angle: 4 },
  { id: 5, x: 170, topY: 60, baseY: 138, width: 19, angle: 12 },
];

const RIGHT_FINGERS: FingerSpec[] = [
  { id: 6, x: 250, topY: 60, baseY: 138, width: 19, angle: -12 },
  { id: 7, x: 280, topY: 36, baseY: 130, width: 21, angle: -4 },
  { id: 8, x: 312, topY: 26, baseY: 126, width: 22, angle: 2 },
  { id: 9, x: 344, topY: 42, baseY: 132, width: 22, angle: 8 },
  { id: 10, x: 378, topY: 96, baseY: 162, width: 24, angle: 24 },
];

export const Level3Manipulative: React.FC<Props> = ({ question, showHint }) => {
  const targetFinger = question.b;
  const [bentFinger, setBentFinger] = useState<number | null>(null);

  useEffect(() => {
    // Reset bent finger when question changes, or open automatically when hint is clicked
    setBentFinger(showHint ? targetFinger : null);
  }, [question.id, showHint, targetFinger]);

  const activeBent = bentFinger;
  const leftCount = activeBent ? activeBent - 1 : 0;
  const rightCount = activeBent ? 10 - activeBent : 0;

  const renderFinger = (f: FingerSpec) => {
    const isBent = activeBent === f.id;
    const isLeftGroup = activeBent !== null && f.id < activeBent;
    const isRightGroup = activeBent !== null && f.id > activeBent;

    let fill = '#FDE68A';
    let stroke = '#D97706';
    let labelFill = '#78350F';

    if (isBent) {
      fill = '#F59E0B';
      stroke = '#92400E';
      labelFill = '#FFFFFF';
    } else if (isLeftGroup) {
      fill = '#38BDF8';
      stroke = '#0284C7';
      labelFill = '#FFFFFF';
    } else if (isRightGroup) {
      fill = '#34D399';
      stroke = '#059669';
      labelFill = '#FFFFFF';
    }

    const fullHeight = f.baseY - f.topY;
    const currentTop = isBent ? f.baseY - fullHeight * 0.34 : f.topY;
    const currentHeight = f.baseY - currentTop;

    return (
      <g
        key={f.id}
        transform={`rotate(${f.angle}, ${f.x + f.width / 2}, ${f.baseY})`}
        onClick={() => setBentFinger(isBent ? null : f.id)}
        className="cursor-pointer transition-opacity hover:opacity-90"
        role="button"
        tabIndex={0}
        aria-label={`Jari nomor ${f.id}${isBent ? ' (sedang ditekuk)' : ''}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setBentFinger(isBent ? null : f.id);
          }
        }}
      >
        <rect
          x={f.x}
          y={currentTop}
          width={f.width}
          height={currentHeight}
          rx={f.width / 2}
          fill={fill}
          stroke={stroke}
          strokeWidth="2.2"
        />
        {/* Fingernail / knuckle detail */}
        {!isBent ? (
          <rect
            x={f.x + 4}
            y={currentTop + 4}
            width={f.width - 8}
            height={10}
            rx={4}
            fill="#FFFFFF"
            opacity="0.45"
          />
        ) : (
          <line
            x1={f.x + 4}
            y1={currentTop + 8}
            x2={f.x + f.width - 4}
            y2={currentTop + 8}
            stroke="#92400E"
            strokeWidth="2"
            strokeLinecap="round"
          />
        )}
        {/* Finger Number */}
        <circle
          cx={f.x + f.width / 2}
          cy={currentTop + currentHeight - 13}
          r={8.5}
          fill={isBent || isLeftGroup || isRightGroup ? 'rgba(15, 23, 42, 0.25)' : 'rgba(255,255,255,0.8)'}
        />
        <text
          x={f.x + f.width / 2}
          y={currentTop + currentHeight - 9.5}
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
          fill={labelFill}
        >
          {f.id}
        </text>
      </g>
    );
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <p className="text-xs font-medium text-slate-600 text-center">
        Klik jari nomor <strong className="text-amber-700">{targetFinger}</strong> untuk menekuknya, atau klik <strong>Bantuan Hitung</strong>.
      </p>

      <div className="w-full max-w-[440px] bg-white rounded-2xl border border-amber-200/80 p-2 sm:p-3 shadow-xs">
        <svg viewBox="0 0 440 225" className="w-full h-auto select-none">
          {/* Left Palm */}
          <path
            d="M52 152 C48 130, 80 120, 118 122 C156 120, 184 134, 182 158 L176 200 C174 212, 160 216, 120 216 C82 216, 62 208, 56 188 Z"
            fill="#FEF3C7"
            stroke="#D97706"
            strokeWidth="2.2"
          />
          {/* Right Palm */}
          <path
            d="M258 158 C256 134, 284 120, 322 122 C360 120, 392 130, 388 152 L384 188 C378 208, 358 216, 320 216 C280 216, 266 212, 264 200 Z"
            fill="#FEF3C7"
            stroke="#D97706"
            strokeWidth="2.2"
          />

          {/* 10 Fingers */}
          {LEFT_FINGERS.map(renderFinger)}
          {RIGHT_FINGERS.map(renderFinger)}

          {/* Palm labels */}
          <text
            x="118"
            y="186"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#92400E"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Tangan Kiri
          </text>
          <text
            x="322"
            y="186"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#92400E"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Tangan Kanan
          </text>
        </svg>
      </div>

      {/* Live readout when any finger is bent */}
      {activeBent !== null && (
        <div className="w-full max-w-md rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-semibold mb-1.5">
            <span className="text-sky-700">
              Kiri: {leftCount} jari = <strong className="font-math">{leftCount * 10}</strong> (puluhan)
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-emerald-700">
              Kanan: {rightCount} jari = <strong className="font-math">{rightCount}</strong> (satuan)
            </span>
          </div>
          {showHint && (
            <p className="font-math text-lg font-bold text-amber-950">
              {leftCount * 10} + {rightCount} = {leftCount * 10 + rightCount}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
