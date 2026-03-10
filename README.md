# Guapo – Coming Soon

Temporary landing page with newsletter signup for Guapo (upcoming skincare webshop). Single service: Vite + React frontend and Node server, deployable to Railway.

## Stack

- **Frontend:** Vite, React, Tailwind CSS, shadcn/ui-style components
- **Backend:** Express (serves built frontend + `POST /api/newsletter-signup`)
- **Newsletter:** [Plunk](https://docs.useplunk.com/) (contacts API, secret key server-side only)

## Setup

1. **Clone and install**

   ```bash
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env` and set:

   - `PLUNK_SECRET_KEY` – Plunk **secret** key from [Plunk dashboard](https://app.useplunk.com). Required for newsletter signup.

   Optionally:

   - `PORT` – Server port (default `3000`). Railway sets this automatically.

3. **Local development**

   - Frontend only (form will 404 on submit without backend):

     ```bash
     npm run dev
     ```

   - Full stack (build + server, for testing signup):

     ```bash
     npm run build
     npm start
     ```

     Then open `http://localhost:3000` (or the port in `PORT`).

## Deploy to Railway

1. Connect this repo to [Railway](https://railway.app).
2. Add a new service from the repo (one service is enough).
3. Set **Root Directory** to this project (if in a monorepo, point to this app).
4. **Build command:** `npm run build`
5. **Start command:** `npm start`
6. **Variables:** Add `PLUNK_SECRET_KEY` with your Plunk secret key. Do not commit it.
7. Deploy. Railway will set `PORT`; the app uses it automatically.

After deploy, the app serves the landing page and `POST /api/newsletter-signup` creates a subscribed contact in Plunk with metadata (`source: "landing"`, `consentAt`, `consentVersion`).

## Compliance

- Single opt-in: users must actively check a consent box before subscribing.
- Consent text and link to privacy information are on the form.
- Footer includes a short privacy section; Plunk handles unsubscribe via links in emails.

## License

Private / internal use.
