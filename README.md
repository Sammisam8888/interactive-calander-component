# Interactive Wall Calendar Component

A polished, interactive React/Next.js calendar component that embraces a physical wall calendar aesthetic.

## Features
- **Range Selection:** Select a start date and an end date.
- **Notes System:** `localStorage`-powered debounced notes for both specific month scopes and dynamic range scopes.
- **Layout:** Responsive layout that stacks on mobile while maintaining a prominent hero image focus, expanding to a wide split screen arrangement on desktop.

## Tech Stack
- Next.js 14 (App Router)
- Tailwind CSS
- clsx
- date-fns
- framer-motion
- lucide-react

## Setup & Running Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000)

## Design Decisions
- `date-fns` was used due to its modular composition unlike Moment.js.
- `framer-motion` adds slight delays and pops to micro interactions to provide a premium feel.
- `localStorage` is used to persist state safely across browser sessions without backend complexity.
- Employs `Playfair Display` and `DM Mono` for a distinctive "editorial" feel.
