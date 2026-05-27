# Tax Loss Harvesting Dashboard

A React + Vite dashboard assignment that simulates crypto tax loss harvesting with real-time gain/loss recalculation based on selected holdings.

## Project Overview
This project implements a fintech-style dashboard with:
- Pre-Harvesting and After-Harvesting tax summary cards
- Selectable holdings table
- Real-time tax impact and savings calculation logic

## Features
- Dynamic STCG/LTCG profit-loss aggregation
- Real-time Net STCG, Net LTCG, and Realised Capital Gains
- Savings message shown only when post-harvesting gains are lower
- Row and select-all checkbox interactions
- Amount-to-sell auto-population for selected holdings
- Responsive UI with sticky table header and mobile horizontal scroll
- Loading and error states with clean dark-theme UX

## Tech Stack
- React (Functional Components)
- Vite
- Tailwind CSS
- JavaScript (ESM)

## Setup Instructions
```bash
npm install
npm run dev
```

For production build:
```bash
npm run build
npm run preview
```

## Folder Structure
```text
src/
  components/
    cards/
    table/
    layout/
  data/
  hooks/
  services/
  utils/
  App.jsx
  main.jsx
```

## Deployment Link
`[Add deployed app URL here]`

## Screenshots
`[Add screenshots here]`

## Assumptions
- Holdings and capital gains are served via mock API responses.
- Tax harvesting impact is calculated on frontend for assignment scope.
- Currency display is INR for tax-focused metrics.

## Future Improvements
- Integrate real backend/APIs with authentication
- Add advanced filters/sorting/search in holdings table
- Add full test coverage for UI flows (selection + harvesting states)
- Add CI pipeline for lint/test/build validation
