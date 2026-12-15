# SplitEasy — Shared Living, Simplified

SplitEasy is a frontend household expense management application designed for roommates living in shared flats, apartments, and hostels. It tracks shared bills—rent, electricity, Wi-Fi, groceries, water, maintenance, and more—and calculates exact individual balances and settlement suggestions.

## Features

- **Household Onboarding & Demo Mode**: Create a household with 2–6 roommates or load the built-in **Flat 302** demo dataset.
- **Financial Calculation Engine**: All monetary values are stored internally as integer paise to prevent floating-point rounding errors, with deterministic remainder distribution.
- **Expense Management**: Add, edit, and delete shared expenses with category icons, payer selection, date, and equal or selective roommate splitting.
- **Search, Filter & Sort**: Filter expense history by description, category, or payer, and sort by date or amount without affecting household totals.
- **Roommate Balances & Suggested Settlements**: View each roommate's total paid, allocated share, and net balance, plus greedy-matched settlement transfers with one-click summary copy.
- **Category Spending Breakdown**: Visual segmented bar and category totals updated in real time.
- **Local Persistence & Exports**: Automatically saves to `localStorage` (`spliteasy:v1`) with JSON backup export, CSV expense export, and household reset.

## Technology Stack

- React 19 + Vite
- Framer Motion (with `prefers-reduced-motion` support)
- Lucide React
- Vitest (unit tests)
- Modular CSS with design tokens (`Inter` & `Manrope`)

## Getting Started

```bash
npm install
npm run dev
```

## Available Commands

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm test` — Run the Vitest unit test suite

## Financial Calculation Overview

- **Integer Paise**: `₹1,200.50` is stored as `120050` paise.
- **Deterministic Splitting**: `baseShare = Math.floor(amount / participants.length)`, with `amount % participants.length` remainder paise distributed 1 paise at a time in stable participant order.
- **Zero-Sum Guarantee**: `Net balance = Amount paid − Allocated share`. The sum of all roommate net balances always equals `0` paise.

## Deployment (Vercel)

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Use the default Vite settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

## Current Limitations & Week 2 Readiness

- Data is stored locally in the browser (`localStorage`) and is not synchronized across roommates' devices.
- Data models (`household`, `roommates`, `expenses` with stable IDs and ISO timestamps) and pure calculation utilities are structured for seamless Week 2 backend API integration.
