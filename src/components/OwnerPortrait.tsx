import { memo } from "react";

export const OwnerPortrait = memo(function OwnerPortrait() {
  return (
    <svg
      className="portrait"
      viewBox="30 50 540 560"
      role="img"
      aria-label="髭と長髪のゴロウの似顔絵"
    >
      <path
        d="M300 66C116 66 66 200 82 330C92 420 44 470 62 570C70 640 180 660 210 610H390C420 660 530 640 538 570C556 470 508 420 518 330C534 200 484 66 300 66Z"
        fill="#111"
      />
      <path d="M40 640C60 540 190 512 300 512C410 512 540 540 560 640Z" fill="#2F5BEA" />
      <path
        d="M214 520C230 560 260 640 262 640H338C340 640 370 560 386 520C330 508 270 508 214 520Z"
        fill="#fff"
      />
      <circle cx="300" cy="300" r="172" fill="#fff" />
      <path
        d="M300 116C206 108 126 190 126 336C180 306 262 236 300 116ZM300 116C394 108 474 190 474 336C420 306 338 236 300 116Z"
        fill="#111"
        stroke="#111"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M128 318C140 366 164 380 196 376C240 370 256 352 300 352C344 352 360 370 404 376C436 380 460 366 472 318C484 440 410 520 300 520C190 520 116 440 128 318Z"
        fill="#111"
      />
      <path d="M256 392Q300 412 344 392Q330 430 300 430Q270 430 256 392Z" fill="#D92B12" />
      <g className="blink">
        <circle cx="236" cy="300" r="13" fill="#111" />
        <circle cx="364" cy="300" r="13" fill="#111" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="M304 296C296 318 288 334 306 336" stroke="#111" strokeWidth="6" />
        <path
          d="M206 266Q234 248 262 262M338 262Q366 248 394 266"
          stroke="#111"
          strokeWidth="13"
        />
        <path
          d="M104 330C112 420 78 480 92 566M496 330C488 420 522 480 508 566M150 180C178 130 230 104 270 98M450 180C422 130 370 104 330 98"
          stroke="#FFC400"
          strokeWidth="5"
        />
      </g>
    </svg>
  );
});
