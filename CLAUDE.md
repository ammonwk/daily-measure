# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**The Daily Measure** is a web application for Food Addicts in Recovery Anonymous (FA) members to plan abstinent meals, calculate weights, and format daily commitment texts. The application prioritizes speed, simplicity, and adherence to sponsor-driven dietary restrictions.

## Development Commands

### Frontend (Vite + React)
- `npm run dev` - Start development server with HMR
- `npm run build` - Type-check with `tsc -b` and build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

### Backend (Express Service)
Navigate to `service/` directory:
- `npm run dev` - Start development server with hot reload (ts-node-dev)
- `npm run build` - Compile TypeScript to `dist/`
- `npm start` - Run compiled production server from `dist/index.js`

## Architecture

### Monorepo Structure
- **Root**: React frontend (Vite + TypeScript + React 19 + Tailwind CSS)
- **service/**: Express backend (TypeScript, serves API and static frontend build)

The Vite dev server proxies `/api` requests to `http://localhost:3000` (the Express backend). In production, the Express server serves both the API and the built frontend from `public/`.

### Key Technical Decisions

**Frontend Stack:**
- React 19 with TypeScript
- Vite for fast builds and HMR
- Tailwind CSS for styling
- Path alias: `@/*` maps to `src/*`

**Backend Stack:**
- Express with TypeScript
- Security: helmet, cors, compression, rate limiting (100 req/15min)
- Serves static files from `public/` directory
- Catch-all route serves `index.html` for client-side routing

**Design Philosophy:**
The application follows a "Cozy Utility" design ethos with a "Japanese Stationery" aesthetic (see `philosophy.md`). This is an anti-food-porn application focused on order and structure, not appetite appeal. UI should be warm, tactile, and supportive—not clinical or gamified.

## Product Context

**Core Features (from PRD):**
1. **Smart Library ("Old Faithfuls")**: 20 pre-built compliant meals broken down by component (Protein, Starch, Veg, Fat, Fruit)
2. **Red List Logic**: Global filter system to hide meals containing restricted ingredients (e.g., Pork, Shellfish, Nightshades, Nuts)
3. **Auto-Weigher**: Automatic portion calculation based on plan type (Woman: 4oz protein, Man: 6oz protein, etc.)
4. **Text Exporter**: Format daily meal plan as text for copying/sharing with sponsor

**Meal Database:**
See `content.md` for the complete curated database of 15 meals (5 breakfasts, 5 lunches, 5 dinners) with detailed ingredient breakdowns and preparation notes.

**User Journeys:**
- Primary use case: "Anxious Planner" - user opens app, selects pre-built meals from library, copies formatted commitment text in <60 seconds
- Key UX principle: Reduce decision fatigue through structure and constraints

## Important Design Constraints

- **Mobile-first responsive design** (PWA capabilities recommended for offline grocery store use)
- **No appetite-triggering language**: Avoid words like "delicious," "decadent," "yummy"
- **Gentle error handling**: No red warnings—use soft fades and gentle tooltips
- **Typography**: Serif fonts for headers (book/menu feel), sans-serif for data (readability)
- **Color palette**: Warm cream backgrounds (#FDFBF7), soft charcoal text (#333333), muted earth tones (Sage, Terracotta, Slate)

## Implemented Features

**Core Features (MVP):**
- ✅ Smart Library with 15 curated meals
- ✅ Red List filtering with 8 restriction categories
- ✅ Auto-Weigher with plan-type defaults
- ✅ Text Exporter with Standard/Shorthand formats

**Advanced Features:**
- ✅ **Meal Editing**: Inline editing of portion sizes with visual indicators for customized amounts
- ✅ **Custom Meal Builder**: Multi-step form to create custom meals from scratch, save to rotation
- ✅ **My Rotation**: Save custom meals with names, delete from rotation (only custom meals deletable)
- ✅ **Multi-Day Planning**: Three view modes (Today, 3-Day, Week) with date navigation
- ✅ **Grocery List**: Ingredient aggregation across multiple days, batch multipliers for meal prep, optional checkoff functionality

## Database & State Management

**Currently using:**
- localStorage for all user data (settings, daily plans, rotation meals)
- Multi-date plan structure: `{ "2025-11-23": { breakfast, lunch, dinner }, ... }`
- Auto-migration from legacy single-day format
- Date utilities for formatting and navigation (src/utils/dates.ts)

**Future enhancement (not yet implemented):**
- Supabase or Firebase for real-time sync across devices
- Cloud backup of meal rotation and historical plans
