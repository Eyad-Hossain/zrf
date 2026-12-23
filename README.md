# SolarGrid

**A Government-Monitored Local Solar Electricity Distribution System**  
ZRF 3rd Annual Science Fair 2026 – Dhaka Division · Reg: **ES 022**

**Team:** Afia Jahin Rupali (Lead), Md. Arif Hossain, Abir Hasan Rifat

## Overview

SolarGrid is a web platform concept that connects medium-scale local solar entrepreneurs to around 100 nearby households under transparent government oversight and a fair, regulated tariff.

Instead of relying only on large power plants or individual home systems, SolarGrid creates a community-level model:
- Local entrepreneurs generate and sell solar electricity.
- Smart meters record household usage automatically.
- The government monitors production, distribution, pricing, and compliance in real time.
- Families get reliable, affordable clean energy, and pressure on the national grid goes down.

## Features

- **Public Overview (`/`)** – Project story, live-style community snapshot, and the 4-step workflow (Generation → Smart Metering → Gov Monitoring → Neighborhood Supply).
- **Entrepreneur Portal (`/entrepreneur`)** – Live node view for a sample Savar micro-plant (Node `SG-DH04`), 24-hour generation vs. demand chart, smart-meter billing table (auto-calculated at the regulated tariff), and a peak-shaving/battery reserve toggle.
- **Government Oversight Dashboard (`/gov-monitor`)** – Regional node list/map view, tariff compliance monitor (flags rates above the ৳12.50/kWh cap), CSV compliance export, and a live audit log.
- **API Routes (simulated, no DB required)**
  - `GET /api/telemetry` – live-style generation, demand, and battery metrics for a node.
  - `GET /api/nodes` – regional nodes with family counts and tariff compliance status.

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/) for telemetry charts
- [Lucide React](https://lucide.dev/) icons
- In-memory simulated data + Next.js Route Handlers (Vercel-ready, no external database)

## Project Structure

```text
src/
  app/
    api/
      nodes/route.ts        # Regional nodes + compliance API
      telemetry/route.ts    # Live telemetry API
    entrepreneur/page.tsx   # Entrepreneur / local business portal
    gov-monitor/page.tsx    # Government oversight dashboard
    page.tsx                # Public overview / community impact
    layout.tsx              # App layout + nav
    globals.css             # Global styles
  components/
    Nav.tsx                 # Top navigation + role switcher
    Footer.tsx              # Team / fair attribution
  lib/
    data.ts                 # Simulated nodes, telemetry, billing, audit data
```

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm start
```

## Deploy to Vercel

```bash
npx vercel --prod --yes
```

If you are not logged in:

```bash
npx vercel login
npx vercel --prod --yes
```

## Notes

- All data is simulated for demonstration (no real meters or payments).
- The regulated tariff used in the demo is **৳12.50/kWh** with a matching compliance cap.
- The concept is based on the SolarGrid project summary (ES 022) for the ZRF 3rd Annual Science Fair 2026 – Dhaka Division.
# zrf
