# Momentum — Study & Focus

A React + TypeScript app prepared for deployment with Vite.

## Run locally

1. Install Node.js 20 or newer.
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run build` to create the production site in `dist/`.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Import that repository at https://vercel.com/new.
3. Keep the framework preset as Vite (or Other), Build Command `npm run build`, and Output Directory `dist`.
4. Deploy. Vercel will provide a public URL.

## Important data note

The included authentication and app storage are browser-local (`localStorage`). Accounts and study data are not synced between devices or browsers and this is not secure server-side authentication. Do not use real or sensitive passwords. A production multi-device app needs a backend/database and proper authentication.
