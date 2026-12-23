import { memo } from "react";

export const GlobalStyle = memo(function GlobalStyle() {
  return (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@500;700;900&display=swap');

    :root {
      --yellow: #FFC400;
      --ink: #111111;
      --paper: #FFFFFF;
      --mist: #F2F2EF;
      --tile: #E9E9E4;
      --gray: #555555;
      --gray-light: #6B6B66;
      --blue: #2F5BEA;
      --error: #C42410;
      --nav-h: 64px;
      --gutter: clamp(20px, 4vw, 40px);
      --pop: cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    html {
      scroll-behavior: smooth;
      /* Keep focused/scrolled-to elements clear of the fixed nav and the sticky confirm bar */
      scroll-padding-top: calc(var(--nav-h) + 8px);
      scroll-padding-bottom: calc(var(--confirm-bar-h, 96px) + 16px);
      text-spacing-trim: trim-start;
    }

    /* Japanese body text is set solid; proportional metrics (palt) only on headings */
    body {
      font-family: 'Zen Kaku Gothic New', sans-serif;
      font-weight: 500;
      font-size: 16px;
      line-height: 1.7;
      background: var(--paper);
      color: var(--ink);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      -webkit-text-size-adjust: 100%;
      /* clip (not hidden) so body doesn't become a scroll container and break the sticky confirm bar */
      overflow-x: clip;
    }

    h1, h2 {
      font-feature-settings: "palt" 1;
      word-break: auto-phrase;
      text-wrap: balance;
    }

    p, .menu-desc { word-break: auto-phrase; text-wrap: pretty; }

    button, input { font: inherit; color: inherit; }
    button { cursor: pointer; border: 0; background: none; }
    button:disabled { cursor: default; }
    a { color: inherit; }

    button, a, input, label {
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
    }

    :focus-visible {
      outline: 3px solid var(--blue);
      outline-offset: 3px;
    }

    ::selection { background: var(--ink); color: var(--yellow); }

    .sr-only {
      position: absolute;
      width: 1px; height: 1px;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
    }

    .skip-link {
      position: fixed;
      top: 8px; left: 8px;
      z-index: 300;
      padding: 10px 20px;
      border-radius: 24px;
      background: var(--ink);
      color: var(--paper);
      font-weight: 700;
      text-decoration: none;
      transform: translateY(-200%);
    }
    .skip-link:focus-visible { transform: translateY(0); }

    .display {
      font-family: 'Dela Gothic One', 'Zen Kaku Gothic New', sans-serif;
      font-weight: 400;
      line-height: 1.2;
    }

    .wrap {
      width: 100%;
      max-width: calc(1120px + var(--gutter) * 2);
      margin-inline: auto;
      padding-inline: var(--gutter);
    }

    /* ─── Motion ─── */
    @keyframes hairLand {
      from { transform: translateY(-14%) rotate(-5deg); }
      to { transform: none; }
    }
    @keyframes blink {
      0%, 94%, 100% { transform: scaleY(1); }
      97% { transform: scaleY(0.1); }
    }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }

    /* ─── Faces ─── */
    .face, .portrait { display: block; width: 100%; height: auto; }
    .face-hair, .cal-hair { transform-origin: 50% 60%; }
    .blink {
      transform-box: fill-box;
      transform-origin: center;
      animation: blink 5s infinite;
    }

    /* ─── Nav ─── */
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: var(--yellow);
      border-bottom: 2px solid transparent;
      transition: border-color 0.2s ease;
    }
    nav.scrolled { border-bottom-color: var(--ink); }
    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: calc(var(--nav-h) - 2px);
    }
    .nav-logo { font-size: 22px; text-decoration: none; padding: 8px 0; }
    .nav-links { display: flex; gap: clamp(16px, 3vw, 32px); }
    .nav-link {
      padding: 10px 0;
      font-weight: 700;
      text-decoration: none;
      text-underline-offset: 6px;
      text-decoration-thickness: 3px;
    }
    .nav-link:hover { text-decoration-line: underline; }

    /* ─── Hero ─── */
    .hero {
      background: var(--yellow);
      padding-top: var(--nav-h);
      overflow: hidden;
      display: flex;
    }
    .hero-inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 24px;
    }
    .hero-copy { align-self: center; padding-block: 32px; }
    .hero h1 {
      font-size: clamp(104px, 18vw, 232px);
      line-height: 0.95;
      letter-spacing: -0.06em;
      margin-left: -0.04em;
      white-space: nowrap;
    }
    .hero-lead {
      margin-top: 24px;
      font-size: clamp(17px, 1.7vw, 21px);
      font-weight: 700;
    }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px 24px;
      margin-top: 32px;
    }
    .hero-tel { font-size: 14px; font-weight: 700; }
    .hero-tel a { display: block; text-decoration: none; }
    .hero-tel span { display: block; }
    .hero-tel .display { font-size: 24px; font-weight: 400; }
    .hero-tel ul {
      display: grid;
      grid-template-columns: auto auto;
      justify-content: start;
      gap: 0 16px;
      margin-top: 6px;
      list-style: none;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .hero .portrait {
      align-self: end;
      /* Grows into the right-hand page margin on wide screens */
      width: calc(100% + max(0px, (100vw - 1200px) / 2));
      max-width: min(800px, calc((100svh - var(--nav-h) - var(--confirm-bar-h, 96px)) * 0.96));
      min-width: 280px;
      margin-inline: auto;
    }
    @media (min-width: 901px) {
      .hero { min-height: min(1000px, calc(100svh - var(--confirm-bar-h, 96px))); }
    }

    /* ─── Buttons ─── */
    .btn-round {
      width: 128px; height: 128px;
      border-radius: 50%;
      background: var(--ink);
      color: var(--yellow);
      font-weight: 900;
      font-size: 19px;
      transition: transform 0.25s var(--pop);
    }
    .btn-round:hover { transform: scale(1.06); }
    .btn-primary {
      min-height: 56px;
      padding: 0 32px;
      border-radius: 28px;
      background: var(--ink);
      color: var(--paper);
      font-weight: 900;
      font-size: 17px;
      white-space: nowrap;
      transition: transform 0.25s var(--pop);
    }
    .btn-primary:hover:not(:disabled) { transform: scale(1.03); }
    .btn-round:active, .btn-primary:active:not(:disabled) { transform: scale(0.97); }
    .btn-primary:disabled {
      background: transparent;
      color: var(--ink);
      box-shadow: inset 0 0 0 2px var(--ink);
      opacity: 0.55;
    }
    .btn-wide { width: 100%; }

    /* ─── Menu ─── */
    .menu { padding-block: clamp(48px, 7vw, 96px); }
    .section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px 24px;
    }
    .section-head h2, .calendar h2 { font-size: clamp(30px, 4vw, 48px); }

    .cat-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin: 24px 0 28px; }
    .cat-tab {
      min-height: 44px;
      padding: 0 18px;
      border-radius: 22px;
      background: var(--tile);
      font-weight: 700;
      font-size: 15px;
      transition: background 0.15s ease;
    }
    .cat-tab:hover { background: #DADAD3; }
    .cat-tab[aria-pressed="true"] { background: var(--ink); color: var(--paper); }

    .menu-grid {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 28px 16px;
    }
    .menu-item {
      display: flex;
      flex-direction: column;
      min-width: 0;
      text-align: left;
      border-radius: 20px;
    }
    .menu-item .face {
      background: var(--tile);
      border-radius: 20px;
      transition: background 0.15s ease;
    }
    .menu-item:hover:not(:disabled) .face { background: #DADAD3; }
    .menu-item[aria-pressed="true"] .face { background: var(--yellow) !important; }
    .menu-item[aria-pressed="true"] .face-hair,
    .cal-hair { animation: hairLand 0.4s var(--pop); }
    .menu-item:disabled { opacity: 0.45; }
    .menu-text { min-width: 0; margin-top: 12px; }
    .menu-name { display: block; font-weight: 900; font-size: 18px; line-height: 1.4; }
    .menu-desc { display: block; font-size: 14px; line-height: 1.5; color: var(--gray); }
    .menu-price { margin-top: 4px; font-weight: 700; white-space: nowrap; }
    .menu-min { margin-left: 8px; font-size: 14px; font-weight: 500; color: var(--gray); }

    /* ─── Booking ─── */
    .booking { background: var(--mist); }
    .booking-inner {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 48px clamp(32px, 6vw, 88px);
      padding-block: clamp(48px, 7vw, 96px);
    }
    .booking-side { display: flex; flex-direction: column; gap: 40px; }

    .calendar-head { display: flex; align-items: center; justify-content: space-between; }
    .month-nav { display: flex; gap: 8px; }
    .month-nav button {
      width: 48px; height: 48px;
      border-radius: 50%;
      background: var(--ink);
      color: var(--paper);
      font-size: 20px;
      font-weight: 700;
    }
    .month-nav button:disabled { background: transparent; color: var(--gray-light); }
    .calendar-note { margin: 8px 0 20px; font-size: 14px; }

    .cal-grid {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 8px clamp(4px, 1vw, 10px);
      text-align: center;
    }
    .cal-dow { font-size: 14px; font-weight: 700; }
    .cal-day {
      position: relative;
      aspect-ratio: 1;
      min-width: 0;
      border-radius: 50%;
      background: var(--paper);
      font-size: 17px;
      font-weight: 900;
      font-variant-numeric: tabular-nums;
      transition: background 0.15s ease;
    }
    .cal-day span { position: relative; }
    .cal-day:hover:not(:disabled) { background: var(--yellow); }
    .cal-day:disabled { background: none; font-weight: 500; color: var(--gray-light); }
    .cal-day.today span { border-bottom: 3px solid currentColor; }
    .cal-day.selected { background: var(--yellow); }
    .cal-day.selected span { top: 14%; border-bottom: 0; }
    .cal-hair {
      position: absolute;
      left: -12%; top: -20%;
      width: 124%; height: 124%;
      pointer-events: none;
    }

    .side-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 0 16px;
      margin-bottom: 16px;
    }
    .side-head h2 { font-size: 20px; font-weight: 900; line-height: 1.5; }
    .slots { display: grid; grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); gap: 10px; }
    .slots-empty { color: var(--gray); }
    .time-slot {
      min-height: 52px;
      border-radius: 26px;
      background: var(--paper);
      font-size: 17px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      transition: background 0.15s ease;
    }
    .time-slot:hover { background: var(--yellow); }
    .time-slot[aria-pressed="true"] { background: var(--ink); color: var(--yellow); }

    /* ─── Form ─── */
    .fields { display: flex; flex-direction: column; gap: 10px; }
    .input-label { display: block; margin-bottom: 6px; font-size: 15px; font-weight: 700; }
    .input-field {
      width: 100%;
      height: 56px;
      padding: 0 22px;
      border: 2px solid var(--ink);
      border-radius: 28px;
      background: var(--paper);
      font-size: 17px;
    }
    .input-field::placeholder { color: var(--gray-light); opacity: 1; }
    .input-field.has-error { border-color: var(--error); }
    .input-error {
      min-height: 24px;
      padding: 2px 22px 0;
      font-size: 14px;
      font-weight: 700;
      color: var(--error);
    }

    /* ─── Confirm bar ─── */
    .confirm-bar {
      position: sticky;
      bottom: 0;
      z-index: 50;
      background: var(--yellow);
      border-top: 2px solid var(--ink);
      padding-bottom: env(safe-area-inset-bottom, 0px);
    }
    .confirm-inner {
      display: flex;
      align-items: center;
      gap: 12px 24px;
      padding-block: 12px;
    }
    .step-faces { display: flex; flex: none; gap: 2px; }
    .step-faces .face { width: 48px; }
    .confirm-text { flex: 1; min-width: 0; line-height: 1.5; }
    .confirm-text p { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .confirm-menu { font-weight: 900; font-size: 17px; }
    .confirm-when { font-weight: 700; font-size: 14px; }
    .confirm-price { font-size: 28px; }
    /* Undo the page's scroll-padding: this button is always in view, so focus must not scroll */
    .confirm-bar .btn-primary { scroll-margin-bottom: calc(-1 * (var(--confirm-bar-h, 96px) + 16px)); }

    /* ─── Footer ─── */
    .footer { background: var(--ink); color: var(--paper); padding-block: 56px 32px; }
    .footer-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; }
    .footer-logo { font-size: 36px; color: var(--yellow); }
    .footer h2 { font-size: 17px; font-weight: 900; }
    .footer h2 span { margin-left: 10px; font-size: 14px; font-weight: 500; }
    .footer p + p, .footer h2 + p, .footer h2 + ul { margin-top: 10px; }
    .footer ul { list-style: none; font-variant-numeric: tabular-nums; }
    .footer-copy { margin-top: 40px; font-size: 14px; }

    /* ─── Modal ─── */
    .modal-overlay {
      position: fixed; inset: 0; z-index: 200;
      display: flex; align-items: center; justify-content: center;
      padding: 16px;
      background: rgba(17, 17, 17, 0.6);
    }
    .modal-content {
      position: relative;
      width: 100%; max-width: 480px;
      max-height: calc(100dvh - 32px);
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 32px clamp(20px, 6vw, 36px);
      border-radius: 28px;
      background: var(--paper);
    }
    .modal-content h2 { font-size: 28px; }
    .modal-close {
      position: absolute; top: 16px; right: 16px;
      width: 44px; height: 44px;
      border-radius: 50%;
      background: var(--tile);
      font-size: 22px;
      line-height: 1;
    }
    .modal-faces { display: flex; gap: 8px; margin-bottom: 16px; padding-right: 48px; }
    .modal-faces .face { flex: 0 1 72px; min-width: 0; border-radius: 16px; background: var(--yellow); }
    .summary { margin: 16px 0 28px; }
    .summary > div {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 10px 0;
      border-bottom: 2px solid var(--tile);
    }
    .summary dt { flex: none; }
    .summary dt span { margin-left: 8px; font-size: 14px; color: var(--gray); }
    .summary dd { min-width: 0; text-align: right; font-weight: 700; overflow-wrap: anywhere; }
    .summary .summary-total { align-items: baseline; border-bottom-color: var(--ink); }
    .summary .summary-total dd { font-size: 26px; font-weight: 400; }
    .summary .summary-note { display: block; }
    .summary .summary-note dd { text-align: left; font-weight: 500; }

    .completed { background: var(--yellow); text-align: center; padding-top: 0; }
    .completed .portrait { width: min(280px, 80%); margin: 24px auto 0; }
    .completed h2 { margin: 24px 0 12px; font-size: 24px; }
    .completed-note { margin: 12px 0 24px; font-size: 14px; }

    /* ─── Error page ─── */
    .error-page {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
      padding: 40px 20px;
      background: var(--yellow);
      text-align: center;
    }
    .error-face { width: 200px; }
    .error-page h1 { font-size: 28px; }

    /* ─── Tablet ─── */
    @media (max-width: 900px) {
      .menu-grid { gap: 24px 12px; }
      .menu-name { font-size: 16px; }
      .confirm-price { font-size: 22px; }
    }

    /* ─── Phone ─── */
    @media (max-width: 720px) {
      .hero-inner, .booking-inner { grid-template-columns: minmax(0, 1fr); }
      .hero-inner { gap: 0; }
      .hero-copy { padding-block: 16px 20px; }
      .hero .portrait { width: 100%; max-width: 420px; }
      .btn-round { width: 112px; height: 112px; font-size: 18px; }
      .footer-grid { grid-template-columns: minmax(0, 1fr); gap: 32px; }

      /* Faces shrink beside the text so all ten menus fit in about one scroll */
      .cat-tab { padding: 0 14px; }
      .menu-grid { grid-template-columns: minmax(0, 1fr); gap: 8px; }
      .menu-item {
        flex-direction: row;
        align-items: center;
        gap: 14px;
        padding: 6px 14px 6px 6px;
        background: var(--mist);
        transition: background 0.15s ease;
      }
      .menu-item .face { flex: none; width: 72px; border-radius: 14px; }
      .menu-item[aria-pressed="true"] { background: var(--yellow); }
      .menu-text { flex: 1; margin-top: 0; }
      .menu-name { font-size: 17px; }
      .menu-price { margin-top: 0; text-align: right; line-height: 1.5; }
      .menu-min { display: block; margin-left: 0; }
      .menu-item[aria-pressed="true"] :is(.menu-desc, .menu-min) { color: var(--ink); }

      .confirm-inner {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 0 12px;
        padding-block: 10px;
      }
      .step-faces { display: none; }
      .confirm-text { font-size: 14px; }
      .confirm-menu { font-size: 15px; }
      .confirm-text .confirm-when { white-space: normal; }
      .confirm-price { grid-row: 2; font-size: 19px; }
      /* No price yet: the prompt takes both rows and may wrap */
      .confirm-text:nth-last-child(2) { grid-row: 1 / span 2; align-self: center; }
      .confirm-text:nth-last-child(2) p { white-space: normal; }
      .confirm-bar .btn-primary {
        grid-column: 2;
        grid-row: 1 / span 2;
        align-self: center;
        min-height: 52px;
        padding: 0 20px;
        font-size: 16px;
      }
    }
  `}</style>
  );
});
