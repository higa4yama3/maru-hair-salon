# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Communication Style

- Direct, straight, simple — no preamble, greetings, or filler phrases
- No step-by-step progress announcements ("First I'll do X...")
- No emojis (except when creating content that requires them)
- Lead with the conclusion
- Point out issues frankly when they exist

## Commands

```bash
npm start          # Start development server
npm run build      # Production build
npm test           # Run tests (Jest + React Testing Library)
npm run deploy     # Build and deploy to GitHub Pages
```

Type-check without emitting: `npx tsc --noEmit`
Lint with zero-warning policy: `react-scripts lint` (also enforced in CI)

## Architecture

**React 18 SPA** — a multi-step appointment booking app for a Japanese hair salon. Built with Create React App, TypeScript strict mode, and Zod for validation.

### State Management

All booking state lives in `App.tsx` and is passed down via props. No Context API or Redux. The flow has 3 steps (tracked via `stepStatus.ts`):
1. Menu selection (services)
2. Date/time selection
3. Customer info → confirmation modal → completion modal

`BookingData` is assembled as a `useMemo` in `App.tsx` from individual state slices, then passed to `ConfirmModal`.

### Key Conventions

- All types in `src/types/index.ts` use `readonly` modifiers for immutability
- Components are wrapped with `React.memo()` and callbacks with `useCallback` throughout
- Styling is entirely centralized in `src/components/GlobalStyle.tsx` — a single CSS-in-JS component with CSS custom properties, keyframe animations, and responsive breakpoints at 900px/720px
- The circle (○ = maru) is a face: `HairFace` draws the hair defined per menu id in `src/constants/hairstyles.ts`. Add an entry there when adding a menu item
- UI text is in Japanese throughout

### Data

- **Menu items** (`src/constants/menu.ts`): 10 services across 5 categories (CUT, COLOR, PERM, TREATMENT, OTHER)
- **Availability** (`src/utils/availability.ts`): Duration-based slot calculation — `getAvailableSlots` / `hasAnySlot` use bookings, blocked slots, business hours, and the current time (`MIN_ADVANCE_HOURS` cutoff). Demo data in `src/constants/demoBookings.ts`
- **Business hours** (`src/constants/schedule.ts`): the only place hours and closing days are written. UI text is built from it with `formatBusinessHours` / `formatClosedDays` (`src/utils/businessHours.ts`)
- **Phone validation** (`src/utils/validation.ts`): `normalizeCustomer` trims text and converts full-width digits, then the Zod schema checks for 11 digits (0X0 numbers, X = 5–9) or 10 digits (others)

### CI/CD

GitHub Actions (`.github/workflows/deploy.yml`) runs lint → type-check → test → build → deploy to GitHub Pages on every push to `main`. Pipeline fails on any lint warning or failing test.
