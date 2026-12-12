export type LevelId = 1 | 2 | 3 | 4 | 5 | 6;

export interface LevelMeta {
  id: LevelId;
  shortTitle: string;
  title: string;
  subtitle: string;
  gasingPrinciple: string;
  manipulativeLabel: string;
  accentHex: string;
  softBgClass: string;
  borderClass: string;
  textClass: string;
  buttonClass: string;
  starsRequired: number;
}

export interface MathQuestion {
  id: string;
  levelId: LevelId;
  a: number;
  b: number;
  answer: number;
  hintTitle: string;
  hintSummary: string;
  // Level-specific metadata for visual props
  patternType?: 1 | 2 | 5 | 10;
  splitInfo?: {
    axis: 'cols' | 'rows';
    partA: number;
    partB: number;
    fixed: number;
    productA: number;
    productB: number;
  };
}

export const QUESTIONS_PER_LEVEL = 10;
export const TOTAL_STARS = 60;

export const LEVELS: LevelMeta[] = [
  {
    id: 1,
    shortTitle: 'Wadah & Isi',
    title: 'Konsep Dasar Perkalian',
    subtitle: 'Perkalian sebagai penjumlahan berulang dengan wadah dan buah apel.',
    gasingPrinciple: 'Konkret dulu: lihat jumlah piring dan isi apel di setiap piring.',
    manipulativeLabel: 'Alat Peraga: Piring & Apel',
    accentHex: '#0284C7',
    softBgClass: 'bg-sky-50',
    borderClass: 'border-sky-200',
    textClass: 'text-sky-700',
    buttonClass: 'bg-sky-600 hover:bg-sky-700 text-white',
    starsRequired: 10,
  },
  {
    id: 2,
    shortTitle: 'Pola 1, 2, 5, 10',
    title: 'Perkalian Pola Mudah',
    subtitle: 'Kuasai angka pola cepat: tetap (×1), ganda (×2), lompat 5 (×5), tambah nol (×10).',
    gasingPrinciple: 'Kenali polanya agar langsung ketemu tanpa menghitung dari satu.',
    manipulativeLabel: 'Alat Peraga: Balok & Ikat Stik',
    accentHex: '#059669',
    softBgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-200',
    textClass: 'text-emerald-700',
    buttonClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    starsRequired: 10,
  },
  {
    id: 3,
    shortTitle: 'Trik Jari 9',
    title: 'Perkalian 9 dengan Trik Jari',
    subtitle: 'Tekuk satu jari dari kiri ke kanan untuk melihat puluhan dan satuannya langsung.',
    gasingPrinciple: 'Jari di kiri bernilai puluhan, jari di kanan bernilai satuan.',
    manipulativeLabel: 'Alat Peraga: 10 Jari Tangan',
    accentHex: '#D97706',
    softBgClass: 'bg-amber-50',
    borderClass: 'border-amber-200',
    textClass: 'text-amber-700',
    buttonClass: 'bg-amber-500 hover:bg-amber-600 text-white',
    starsRequired: 10,
  },
  {
    id: 4,
    shortTitle: 'Pola Menengah',
    title: 'Perkalian 3, 4, 6, 7, dan 8',
    subtitle: 'Latih kombinasi perkalian dasar dengan memecah susunan kotak menjadi bagian mudah.',
    gasingPrinciple: 'Pecah kotak menjadi perkalian 5 atau 2 yang sudah kamu kuasai.',
    manipulativeLabel: 'Alat Peraga: Susunan Kotak (Array)',
    accentHex: '#7C3AED',
    softBgClass: 'bg-violet-50',
    borderClass: 'border-violet-200',
    textClass: 'text-violet-700',
    buttonClass: 'bg-violet-600 hover:bg-violet-700 text-white',
    starsRequired: 10,
  },
  {
    id: 5,
    shortTitle: 'Puluhan Penuh',
    title: 'Puluhan Penuh dengan Satuan',
    subtitle: 'Kalikan angka depannya dulu lalu tambahkan nol dari ikatan puluhan.',
    gasingPrinciple: 'Kalikan angka puluhan dengan satuan, lalu pasang angka nol di belakang.',
    manipulativeLabel: 'Alat Peraga: Ikatan Stik Puluhan',
    accentHex: '#EA580C',
    softBgClass: 'bg-orange-50',
    borderClass: 'border-orange-200',
    textClass: 'text-orange-700',
    buttonClass: 'bg-orange-600 hover:bg-orange-700 text-white',
    starsRequired: 10,
  },
  {
    id: 6,
    shortTitle: 'Mencongak 2 Digit',
    title: '2 Digit × 1 Digit (Kiri ke Kanan)',
    subtitle: 'Inti perkalian cepat GASING: hitung dari puluhan (biru) lalu satuan (hijau).',
    gasingPrinciple: 'Mulai dari nilai tempat terbesar (puluhan), baru gabungkan satuannya.',
    manipulativeLabel: 'Alat Peraga: Blok Puluhan & Satuan',
    accentHex: '#0D9488',
    softBgClass: 'bg-teal-50',
    borderClass: 'border-teal-200',
    textClass: 'text-teal-700',
    buttonClass: 'bg-teal-600 hover:bg-teal-700 text-white',
    starsRequired: 10,
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateLevelQuestions(levelId: LevelId): MathQuestion[] {
  switch (levelId) {
    case 1: {
      // Wadah (1..5) & Isi (2..6), ordered from gentle to richer
      const easyPool: Array<[number, number]> = [
        [2, 2],
        [2, 3],
        [3, 2],
        [2, 4],
        [3, 3],
        [2, 5],
      ];
      const mediumPool: Array<[number, number]> = [
        [3, 4],
        [4, 2],
        [4, 3],
        [3, 5],
        [4, 4],
        [5, 2],
        [5, 3],
        [4, 5],
        [3, 6],
        [5, 4],
        [4, 6],
        [5, 5],
      ];
      const selected = [
        ...shuffle(easyPool).slice(0, 4),
        ...shuffle(mediumPool).slice(0, 6),
      ];
      return selected.map(([a, b], idx) => {
        const answer = a * b;
        const repeated = Array(a).fill(b).join(' + ');
        return {
          id: `l1-${idx}-${a}x${b}`,
          levelId: 1,
          a,
          b,
          answer,
          hintTitle: `${a} piring, masing-masing berisi ${b} apel`,
          hintSummary: `${repeated} = ${answer}`,
        };
      });
    }

    case 2: {
      // Perkalian 1, 2, 5, dan 10
      const candidates: Array<{ a: number; b: number; pattern: 1 | 2 | 5 | 10 }> = [];
      const ones = shuffle([3, 4, 6, 7, 8, 9]).slice(0, 2);
      const twos = shuffle([3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
      const fives = shuffle([2, 3, 4, 6, 7, 8, 9]).slice(0, 3);
      const tens = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2);

      ones.forEach((b) => candidates.push({ a: 1, b, pattern: 1 }));
      twos.forEach((b) => candidates.push({ a: 2, b, pattern: 2 }));
      fives.forEach((b) => candidates.push({ a: 5, b, pattern: 5 }));
      tens.forEach((b) => candidates.push({ a: 10, b, pattern: 10 }));

      return shuffle(candidates).map(({ a, b, pattern }, idx) => {
        const answer = a * b;
        let hintTitle = '';
        let hintSummary = '';
        if (pattern === 1) {
          hintTitle = 'Pola ×1: Angkanya tetap sama!';
          hintSummary = `1 kelompok isi ${b}, jadi hasilnya tetap ${b}.`;
        } else if (pattern === 2) {
          hintTitle = 'Pola ×2: Gandakan angkanya!';
          hintSummary = `${b} + ${b} = ${answer}`;
        } else if (pattern === 5) {
          const skip = Array.from({ length: b }, (_, i) => (i + 1) * 5).join(', ');
          hintTitle = `Pola ×5: ${b} kelompok isi 5 (hitung lompat 5)`;
          hintSummary = `${skip} → hasilnya ${answer}`;
        } else {
          hintTitle = 'Pola ×10: Tambahkan angka 0 di belakang!';
          hintSummary = `${b} ikat puluhan = ${b} dengan tambahan 0 → ${answer}`;
        }
        return {
          id: `l2-${idx}-${a}x${b}`,
          levelId: 2,
          a,
          b,
          answer,
          patternType: pattern,
          hintTitle,
          hintSummary,
        };
      });
    }

    case 3: {
      // Perkalian 9 x (1..10)
      const factors = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
      return factors.map((b, idx) => {
        const answer = 9 * b;
        const tens = b - 1;
        const ones = 10 - b;
        return {
          id: `l3-${idx}-9x${b}`,
          levelId: 3,
          a: 9,
          b,
          answer,
          hintTitle: `Tekuk jari ke-${b} dari kiri!`,
          hintSummary: `${tens} jari di kiri (${tens * 10}) + ${ones} jari di kanan (${ones}) = ${answer}`,
        };
      });
    }

    case 4: {
      // Perkalian 3, 4, 6, 7, 8 (avoiding trivial x1, x2, x5, x9, x10)
      const pairs: Array<[number, number]> = [];
      const firstFactors = [3, 4, 6, 7, 8];
      const secondFactors = [3, 4, 6, 7, 8];
      for (const a of firstFactors) {
        for (const b of secondFactors) {
          pairs.push([a, b]);
        }
      }
      // Guarantee coverage of 3, 4, 6, 7, 8
      const picked: Array<[number, number]> = [];
      for (const f of firstFactors) {
        const matching = shuffle(pairs.filter(([a]) => a === f));
        picked.push(matching[0], matching[1]);
      }
      return shuffle(picked).map(([a, b], idx) => {
        const answer = a * b;
        // Split cols (b) or rows (a) along anchor 5 (if >= 6) or anchor 2 (if <= 4)
        let axis: 'cols' | 'rows' = 'cols';
        let fixed = a;
        let partA = 5;
        let partB = b - 5;

        if (b >= 6) {
          axis = 'cols';
          fixed = a;
          partA = 5;
          partB = b - 5;
        } else if (a >= 6) {
          axis = 'rows';
          fixed = b;
          partA = 5;
          partB = a - 5;
        } else {
          axis = 'cols';
          fixed = a;
          partA = 2;
          partB = b - 2;
        }

        const productA = fixed * partA;
        const productB = fixed * partB;

        return {
          id: `l4-${idx}-${a}x${b}`,
          levelId: 4,
          a,
          b,
          answer,
          splitInfo: {
            axis,
            partA,
            partB,
            fixed,
            productA,
            productB,
          },
          hintTitle: `Pecah kotak ${a} × ${b} menjadi dua bagian mudah:`,
          hintSummary:
            axis === 'cols'
              ? `(${a} × ${partA}) + (${a} × ${partB}) = ${productA} + ${productB} = ${answer}`
              : `(${partA} × ${b}) + (${partB} × ${b}) = ${productA} + ${productB} = ${answer}`,
        };
      });
    }

    case 5: {
      // Puluhan penuh (20..90) x satuan (2..9)
      const tensOptions = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 3, 4]);
      const onesOptions = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 3, 5]);
      const used = new Set<string>();
      const list: Array<[number, number]> = [];

      for (let i = 0; i < 10; i++) {
        let t = tensOptions[i % tensOptions.length];
        let o = onesOptions[i % onesOptions.length];
        let key = `${t * 10}x${o}`;
        while (used.has(key)) {
          t = 2 + Math.floor(Math.random() * 8);
          o = 2 + Math.floor(Math.random() * 8);
          key = `${t * 10}x${o}`;
        }
        used.add(key);
        list.push([t * 10, o]);
      }

      return list.map(([a, b], idx) => {
        const front = a / 10;
        const frontProd = front * b;
        const answer = a * b;
        return {
          id: `l5-${idx}-${a}x${b}`,
          levelId: 5,
          a,
          b,
          answer,
          hintTitle: 'Kalikan angka depan dulu, lalu tambahkan 0:',
          hintSummary: `${front} × ${b} = ${frontProd}, lalu tambah 0 menjadi ${answer}`,
        };
      });
    }

    case 6: {
      // 2 digit x 1 digit dari kiri ke kanan
      const noCarryPool: Array<[number, number]> = [
        [12, 3],
        [13, 3],
        [21, 4],
        [22, 4],
        [23, 3],
        [31, 3],
        [32, 3],
        [41, 2],
        [42, 4],
      ];
      const carryPool: Array<[number, number]> = [
        [23, 4],
        [24, 3],
        [25, 4],
        [34, 3],
        [35, 3],
        [36, 2],
        [43, 4],
        [45, 3],
        [52, 4],
        [54, 3],
        [63, 3],
        [64, 2],
        [72, 4],
      ];

      const chosen = [
        ...shuffle(noCarryPool).slice(0, 4),
        ...shuffle(carryPool).slice(0, 6),
      ];

      return chosen.map(([a, b], idx) => {
        const tens = Math.floor(a / 10) * 10;
        const ones = a % 10;
        const tensProd = tens * b;
        const onesProd = ones * b;
        const answer = a * b;
        return {
          id: `l6-${idx}-${a}x${b}`,
          levelId: 6,
          a,
          b,
          answer,
          hintTitle: 'Hitung dari Kiri ke Kanan (Puluhan dulu, baru Satuan):',
          hintSummary: `(${tens} × ${b}) + (${ones} × ${b}) = ${tensProd} + ${onesProd} = ${answer}`,
        };
      });
    }
  }
}
