# Hedamo — Frontend UI Assignment

## 1. Project Overview
- This repository is a frontend UI assignment; it is not a production application.
- Purpose: demonstrate UI craft, clarity, and institutional visual judgment through a disclosure-focused interface.
- The Hedamo domain is used as a contextual example: a structured disclosure model presenting producer-declared product information.

## 2. What This Project Does
- Presents producer-declared product disclosures in a list view and a detail view.
- Supports search, filtering (category, status), and sorting (name, last updated).
- Provides a product detail view with a disclosure summary and version history.
- Emphasizes transparency and traceability of producer-declared information.

## 3. What This Project Does NOT Do
- The interface does not perform independent confirmation, attest to accuracy, or make authoritative claims about the information shown.
- All information shown is producer-declared; data used in the assignment is mocked or local for demonstration and review.
- This project is not an authority, audit, or compliance tool.

## 4. Disclosure Philosophy
- The project follows a "disclosure over confirmation" approach: the UI surfaces what producers report and avoids making independent judgments about that content.
- Responsibilities: producers supply disclosures; viewers are responsible for how they interpret and use disclosed information.
- UI choices are intentionally restrained to avoid implying institutional authority or endorsement.

## 5. UI & Design Principles
- Calm, institutional visual design that prioritizes legibility and reduced visual noise.
- Neutral color palette and muted tonal accents to avoid emphasis that could imply rank or authority.
- Clear typographic hierarchy for fast scanning and comprehension.
- Restrained interactions (subtle hover/focus states, smooth transitions) to support accessibility and predictability.
- Language is framed to attribute statements to producers and to avoid implying institutional claims.

## 6. Tech Stack
- Frontend: React + TypeScript (Vite toolchain)
- Styling: Tailwind CSS
- Icons: Lucide
- Data layer: Supabase client is included for example queries; the assignment uses mocked or local data by default.
- Tooling: ESLint and TypeScript for static checks.

## 7. Running the Project Locally
1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Common tasks:

```bash
npm run typecheck
npm run build
npm run preview
```

Notes:
- The dev server runs on the local host (default Vite port). If network access is required, start the dev server with the `--host` option.
- If a Browserslist warning appears, follow the guidance shown in the terminal to update the local browsers database.

## 8. Notes & Assumptions
- Scope: front-end UI and UX; the project prioritizes clarity, accessibility, and polish over backend feature breadth.
- Out of scope: backend enforcement, production authentication, secure data storage, and automated content assessment.
- Data: example queries and client code may reference Supabase, but the assignment uses mocked/local data for repeatable review and testing.
- Accessibility: components include basic ARIA and focus handling; a separate accessibility audit would be recommended for production readiness.

---

If helpful, I can start the dev server and provide the local preview URL, add small tests for filtering and sorting, or produce a short manual QA checklist (accessibility, i18n, design review).