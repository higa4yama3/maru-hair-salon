/** Shapes drawn around the blank face (circle at 60,68 r34 in a 120×120 box). */
export interface Hairstyle {
  readonly color?: string;
  /** Hair behind the face */
  readonly back?: string;
  /** Hair over the forehead */
  readonly front?: string;
  readonly tint?: { readonly d: string; readonly color: string };
  readonly strokes?: {
    readonly d: string;
    readonly color: string;
    readonly width: number;
  };
}

type Curl = readonly [x: number, y: number, r: number];

const curls = (list: readonly Curl[]): string =>
  list
    .map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`)
    .join("");

const LONG_BACK = "M60 18C28 18 16 42 18 70V120H102V70C104 42 92 18 60 18Z";
const CENTER_PART =
  "M60 32C40 30 25 46 25 72C36 64 52 54 60 32ZM60 32C80 30 95 46 95 72C84 64 68 54 60 32Z";

export const BALD: Hairstyle = {};

/** Keyed by menu item id (see menu.ts) */
export const HAIRSTYLES: Readonly<Record<number, Hairstyle>> = {
  // カット
  1: {
    back: "M60 20C30 20 17 42 18 70V94Q18 102 27 102H93Q102 102 102 94V70C103 42 90 20 60 20Z",
    front: "M24 68C24 42 42 31 60 31C78 31 96 42 96 68C82 64 72 54 68 42C58 56 42 66 24 68Z",
  },
  // メンズカット
  2: {
    front:
      "M23 66C16 28 44 18 62 20C84 14 106 30 97 66C93 52 88 48 80 46C64 52 46 50 36 44C28 50 25 56 23 66Z",
  },
  // 前髪カット
  3: {
    front: "M24 62C24 40 40 30 60 30C80 30 96 40 96 62Z",
    strokes: { d: "M36 44V60M48 38V60M60 36V60M72 38V60M84 44V60", color: "#fff", width: 1.6 },
  },
  // カラー
  4: { color: "#D92B12", back: LONG_BACK, front: CENTER_PART },
  // ハイライト
  5: {
    back: LONG_BACK,
    front: CENTER_PART,
    strokes: {
      d: "M24 60V116M32 98V116M96 60V116M88 98V116M42 42Q50 38 56 36M78 42Q70 38 64 36",
      color: "#F29A00",
      width: 4,
    },
  },
  // ダブルカラー
  6: {
    back: LONG_BACK,
    front: CENTER_PART,
    tint: {
      d: "M18 84H27C30 94 38 102 46 104V120H18ZM102 84H93C90 94 82 102 74 104V120H102Z",
      color: "#E84C9A",
    },
  },
  // パーマ
  7: {
    back: curls([
      [28, 40, 15], [44, 26, 15], [62, 21, 15], [80, 28, 15], [93, 42, 15], [98, 60, 14],
      [22, 58, 14], [20, 76, 13], [100, 78, 13], [24, 92, 12], [97, 93, 12],
    ]),
    front: curls([[36, 46, 11], [50, 38, 11], [66, 37, 11], [82, 45, 11]]),
  },
  // ヘッドスパ
  8: {
    color: "#8CC8F5",
    back: curls([[36, 34, 14], [54, 22, 16], [74, 24, 15], [90, 38, 13], [26, 48, 11]]),
    front: curls([[38, 46, 10], [54, 40, 11], [70, 40, 11], [84, 48, 9]]),
    tint: {
      d: curls([[42, 28, 4], [62, 18, 4], [82, 32, 3], [104, 20, 4], [16, 30, 3]]),
      color: "#fff",
    },
  },
  // トリートメント
  9: {
    back: LONG_BACK,
    front: CENTER_PART,
    strokes: {
      d: "M40 40Q50 33 56 34M80 40Q70 33 64 34M22 78V108M98 78V108",
      color: "#fff",
      width: 3.4,
    },
  },
  // 眉カット
  10: {
    strokes: { d: "M39 58Q48 51 56 57M64 57Q72 51 81 58", color: "#111", width: 6.5 },
  },
};
