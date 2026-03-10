# Guapo Landing – OpenMemory Guide

## Overview

Temporary coming-soon landing page for Guapo (skincare webshop). Single deployable unit: Vite + React frontend and Express server; newsletter signup via Plunk (secret key server-side only). Deploy to Railway as one service.

## Architecture

- **Frontend:** Vite + React + Tailwind + shadcn-style UI. Single page: hero + newsletter form + footer with privacy.
- **Backend:** Express in `server/`. Serves `dist/` static files and `POST /api/newsletter-signup`; calls Plunk Contacts API.
- **Build:** `npm run build` → `tsc` (server) + `vite build` (client). `npm start` runs `node server-dist/index.js`.

## User Defined Namespaces

- (Leave blank – user populates)

## Components

- **ComingSoon** (`src/components/coming-soon.tsx`) – Layout: logo, headline, copy, NewsletterSignup, footer with #privacy.
- **NewsletterSignup** (`src/components/newsletter-signup.tsx`) – Form: email, unchecked consent checkbox, consent text + privacy link, submit; calls `/api/newsletter-signup`.
- **Server** (`server/index.ts`) – Express app: JSON body parser, `/api/newsletter-signup` (validates email + consent, creates Plunk contact with `subscribed: true`, metadata `source`, `consentAt`, `consentVersion`), static from `dist`, SPA fallback.
- **Plunk** (`server/plunk.ts`) – `createContact(secretKey, { email, subscribed, data })` → `POST https://next-api.useplunk.com/contacts`.

## Patterns

- **Brand:** Primary `#051537`; headings Lexend, body Inter (see `tailwind.config.js`, `index.html` fonts).
- **Compliance:** Single opt-in; consent checkbox unchecked by default; consent text + link to `#privacy`; footer privacy section.
- **Env:** `PLUNK_SECRET_KEY` required for signup; `PORT` optional (Railway sets it).
