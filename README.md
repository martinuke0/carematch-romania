# CareMatch Romania

Practical platform matching Romanian families with verified home caregivers for elderly relatives.

## Problem
Romania has ~4.1 million people over 65. Formal home care covers only a tiny fraction of needs (hundreds of licensed services for millions). Many elderly live alone or have children abroad. Demand far exceeds supply of reliable caregivers.

## Solution
Simple marketplace:
- Families post care needs (hours, location, type)
- Verified caregivers offer availability
- Booking, messaging, payments, reviews
- Start in Bucharest/Ilfov, Cluj, Timisoara then expand

## Tech Stack (KISS + Enterprise Ready)
- Next.js 14 App Router + TypeScript
- Tailwind CSS
- Prisma + SQLite (easy local/dev, swap to Postgres)
- NextAuth for auth
- Deploy: Vercel + Supabase/Postgres in one click

## Quick Start
```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

## Action Plan to Launch & Profit
1. **Validate** (Week 1): Talk to 20 families in Bucharest with elderly parents. Post on Facebook groups.
2. **Supply** (Week 1-2): Recruit 30 caregivers via nursing school boards, Facebook, OLX. Simple ID + reference check.
3. **Launch MVP** (Week 2): Deploy, get first 10 bookings.
4. **Monetize**: 15% commission on bookings or subscription for caregivers.
5. **Geo expand**: After 50 successful matches, open Cluj then secondary cities.
6. **Legal**: Partner with local social services or get basic insurance.

Profit potential: High margins once supply is onboarded. Recurring bookings.

## Architecture
- `/app` - pages & API routes
- `/prisma` - schema
- `/components` - reusable UI
- Clean separation, easy to extend with payments (Stripe) or SMS.

Built for real use, not demo fluff.
