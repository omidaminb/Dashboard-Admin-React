# Admin Dashboard

A responsive dashboard for managing an online education platform. The app currently focuses on course and course-category management, with sign-in and registration flows.

Live demo: [shopping-bag-sigma.vercel.app](https://dashboard-admin-react-javascript.vercel.app/)

## Features

- Sign in and register as an administrator.
- Browse, search, sort, and filter courses; load course results as you scroll.
- View course details and add, edit, or delete courses.
- Browse and manage course categories with pagination.
- Switch between Persian and English and use the right-to-left interface.
- Persist mock users, tokens, and course changes in browser `localStorage`.

## Tech stack

- **React 19** and **React Router 7** for the UI and client-side routing.
- **Vite 8** for local development and production builds.
- **TanStack Query 5** for server-state fetching and caching.
- **Axios** for HTTP requests.
- **React Hook Form** for form handling.
- **i18next** and **react-i18next** for translations.
- **Mock Service Worker (MSW)** for the in-browser mock API.
- **React Toastify** for notifications.
- **ESLint 10** for linting.
- Custom CSS for styling and responsive layouts.

## Getting started

### Requirements

- Node.js compatible with Vite 8
- npm

### Install and run

```bash
git clone https://github.com/omidaminb/dashboard-admin.git
cd dashboard-admin
npm install
npm run dev
```

Vite opens the app in your browser. The mock API starts with the app, so a separate backend is not required for local use.

## Configuration

The app reads its API base URL and course-category page size from Vite environment variables. To configure them locally, create an ignored `.env.local` file:

```dotenv
VITE_BASE_URL=/api/fakeServer
VITE_PAGE_SIZE=10
```

MSW handles requests under `/api/fakeServer`. Mock account, token, and course data is stored in the current browser's `localStorage`.

## Available scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the Vite development server.    |
| `npm run build`   | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint`    | Run ESLint.                           |

## Project structure

```text
src/
├── auth/          # Guest and protected route guards
├── components/    # Shared UI components
├── context/       # Shared application state
├── core/          # API services, hooks, and i18n setup
├── features/      # Course, category, and identity features
├── hooks/         # Reusable application hooks
├── layout/        # Application and identity layouts
├── mocks/         # MSW handlers and initial mock data
└── pages/         # Route-level pages
```

## Deployment

The repository includes a Netlify configuration. Build the app with `npm run build` and publish the generated `dist/` directory. The Netlify configuration also rewrites routes to `index.html` for client-side routing.
