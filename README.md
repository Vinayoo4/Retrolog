# SALTEDHASH Monorepo

Welcome to the SALTEDHASH workspace. This repository contains a suite of standalone, branded Progressive Web Apps (PWAs) optimized for performance, security, and offline support.

## Architecture

*   **Frontend**: Vue 3 + Vite, fully configured for PWA installation (Service Workers, offline fallbacks, and local drafts via IndexedDB).
*   **Backend**: Node.js + Express. A monolithic API powering the suite.
*   **Storage**: Local JSON files with atomic write locks for stability. No external DB required.
*   **Security**: Salted password hashes using `bcryptjs` and stateless JWT-based session management.

## Included Apps

*   **Snap Code Shop (`apps/snap-code-shop`)**: Convert code sketches into clean, executable code snippets.
*   **Twittable Snippets (`apps/twittable-snippets`)**: Format and convert code highlights into clean tweet or thread formats.

## Setup & Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Build Services
```bash
npm run build
```

### 3. Local Development (All Services)
```bash
npm run dev-start
```

### 4. Production Start (Backend)
```bash
npm run serve
```
*Note: The frontend builds output static files to `apps/*/dist` that should be served by your preferred static file host (e.g., Nginx, Vercel, Netlify) while the backend needs a Node process.*

## Environment Variables

By default, the apps run locally at `http://localhost:3000`. To point the frontends to a production backend, define:

```
VITE_API_URL=https://api.yourdomain.com
```

In the backend, ensure you change the secret:

```
JWT_SECRET=your_production_secret
PORT=3000
```

## Data Management
All JSON data is stored locally in the `data/` directory at the root. The repository ignores local data changes, allowing safe data state without muddying git commits.

## Testing
Core logic verification is handled by vitest in the backend module.
```bash
npm test
```
