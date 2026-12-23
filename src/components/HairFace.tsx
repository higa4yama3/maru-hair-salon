import { memo } from "react";
import type { Hairstyle } from "../constants/hairstyles";

interface HairFaceProps {
  readonly hairstyle: Hairstyle;
}

export const HairFace = memo(function HairFace({ hairstyle }: HairFaceProps) {
  const { color = "#111", back, front, tint, strokes } = hairstyle;
  return (
    <svg className="face" viewBox="0 0 120 120" aria-hidden="true">
      {back && <path className="face-hair" d={back} fill={color} />}
      <circle cx="60" cy="68" r="34" fill="#fff" />
      <g className="face-hair">
        {front && <path d={front} fill={color} />}
        {tint && <path d={tint.d} fill={tint.color} />}
        {strokes && (
          <path
            d={strokes.d}
            fill="none"
            stroke={strokes.color}
            strokeWidth={strokes.width}
            strokeLinecap="round"
          />
        )}
      </g>
      <circle cx="48" cy="70" r="3" fill="#111" />
      <circle cx="72" cy="70" r="3" fill="#111" />
      <path
        d="M54 84Q60 89 66 84"
        fill="none"
        stroke="#111"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
});
