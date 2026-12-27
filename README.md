# Elsewhere

Elsewhere is a premium, India-first property discovery and hospitality marketplace. It helps travellers find distinctive stays across India and gives hosts a simple way to share their homes.

## Overview

Elsewhere focuses on curated, geographically grounded stays: heritage havelis, plantation cottages, beach houses, mountain cabins, houseboats and more. The frontend is a React application built with Vite and Tailwind CSS.

## Core features

- India-first destination and property catalogue (12 destinations, 60+ sample properties).
- Property search and filters (city, state, locality, category, budget in INR, guests, bedrooms, amenities).
- StayMatch, StayProof, TruePrice, LocalLens and StayCare signature features.
- Guest, host and admin dashboards.
- Booking flow with confirmation.
- Wishlist and compare.
- INR pricing and Indian localization.

## Technology stack

- React 19
- Vite 6
- React Router 7 (HashRouter)
- Tailwind CSS 3
- Lucide React

## Project structure

```
src/
  components/   Reusable UI components
  pages/        Route-level pages
  features/     Feature modules
  services/     Data and auth services
  data/         Destination and property datasets
  hooks/        Custom hooks
  assets/       Static assets
  utils/        Helpers and filters
public/         Public assets
```

## Installation

```bash
npm install
```

## Local development

```bash
npm run dev
```

Open http://127.0.0.1:5173.

## Build

```bash
npm run build
npm run preview
```

## Environment variables

No environment variables are required for the demo build. Keep any future API keys in a local `.env` file and never commit them.

## Deployment

The project is configured for GitHub Pages under the `/Elsewhere-Property/` base path using HashRouter. Push to `main` to trigger the GitHub Actions workflow in `.github/workflows/deploy.yml`. In the repository settings, set Pages source to GitHub Actions.

Repository: https://github.com/Akash117Pandya/Elsewhere-Property

Live website: https://akash117pandya.github.io/Elsewhere-Property/

## Current demo limitations

- Authentication is a frontend demo only. Passwords are stored in browser storage.
- Admin credentials are demo-only and must be replaced by a backend before production.
- Property inventory is sample data, clearly marked as sample listings.
- Images are local demo images; replace with licensed destination-specific photography for production.