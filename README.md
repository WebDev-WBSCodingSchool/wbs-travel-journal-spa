# WBS Travel Journal SPA

Starter code for the authentication and authorization module at WBS Coding School. A React single-page app, written in TypeScript, that lists, creates, updates and deletes travel posts through the [Travel Journal API](https://github.com/WebDev-WBSCodingSchool/wbs-travel-journal-api).

The JavaScript version of this starter is tagged `javascript-final`.

## Setup

Set up the [Travel Journal API](https://github.com/WebDev-WBSCodingSchool/wbs-travel-journal-api) first and keep it running on port `8000`.

- Fork the repo and clone your fork
- `cd` into the working directory
- Use the latest LTS of Node.js
- `npm i` to install dependencies
- Optional: create a `.env.development.local` file with `VITE_APP_TRAVEL_JOURNAL_API_URL` if your API does not run on the default `http://localhost:8000`

The development server runs on `http://localhost:5173`.

The `allowScripts` field in `package.json` lists the dependencies whose install scripts have been reviewed. During `npm i`, npm prints a notice for any package with install scripts that is not in that list. The only entry, `fsevents`, is an optional macOS dependency of Vite.

## Commands

- `npm run dev`: starts the development server with the variables from `.env.development.local`
- `npm run lint`: checks the code with [oxlint](https://oxc.rs/docs/guide/usage/linter)
- `npm run build`: type-checks the code with `tsc -b` and builds the app into `dist` with the variables from `.env.production.local`
- `npm run preview`: serves the build from `dist`

## Usage

The app starts in `src/main.tsx`. `src/App.tsx` returns a `BrowserRouter` from React Router, and every route is nested under `RootLayout`, which renders the navigation bar and the toast container around an `Outlet`.

The path alias `@/` points to `src/`, so imports do not need long relative paths. It is set in `vite.config.ts` for Vite and in `tsconfig.app.json` for TypeScript:

```ts
// src/pages/Home.tsx
import { getPosts } from '@/data';
// instead of
import { getPosts } from '../data';
```

Each folder re-exports its modules from an `index.ts` file:

```ts
// This
import { PostCard, PostsSkeleton } from '@/components';
// instead of this
import PostCard from '@/components/Posts/PostCard';
import PostsSkeleton from '@/components/UI/PostsSkeleton';
```

```bash
src
├── App.tsx           # Routes
├── components        # Components used by pages (Posts, UI)
├── config            # Validates the environment variables with Zod
├── data              # Functions that call the API
├── index.css         # Tailwind CSS and daisyUI
├── layouts           # Layout routes that render an Outlet
├── main.tsx          # Entry point
├── pages             # Components mapped to a route
└── types             # Shared TypeScript types
```

The login and register pages are forms without logic yet: you connect them to the API in the authentication exercises.

## Setup checklist

- Run the API and the development server
- Read through each file to get an overview of the app
- Visit each page in the browser
- Use the UI to create, update and delete a post
