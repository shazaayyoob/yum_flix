# YumFlix — Frontend

Frontend for the YumFlix recipe browser. Built with React + Vite and designed to consume the YumFlix backend API.

Features
- Browse recipe cards
- View recipe details
- Mark recipes as favorites

Tech stack
- React (JSX)
- Vite (dev server + build)
- Vanilla CSS in `src` (component styles)

Prerequisites
- Node.js 16+ and npm
- The YumFlix backend running (see `../backend`) — by default the backend listens on port `5000`.

Quick start (frontend)
1. Open a terminal and change into the `frontend` folder:

```powershell
cd frontend
```

2. Install dependencies:

```powershell
npm install
```

3. Start the dev server (Vite):

```powershell
npm run dev
```

The app will open at `http://localhost:5173` (or another port Vite chooses). You can now browse the site and it will hot-reload on changes.

Build for production

```powershell
npm run build
npm run preview
```

Environment / API
- The frontend expects the backend API to be available; by default the backend runs on `http://localhost:5000`.
- If you need to override the API base URL, create a `.env` file in `frontend` and add:

```
VITE_API_BASE_URL=http://localhost:5000
```

(Vite exposes env variables prefixed with `VITE_` to client code.)

Project structure (important files)
- `index.html` — Vite entry
- `src/main.jsx` — React entry point
- `src/App.jsx` — Main app component
- `src/api/api.js` — API helper used by components
- `src/components/` — UI components (`Navbar.jsx`, `Footer.jsx`, `RecipeCard.jsx`)
- `src/pages/` — Page components (`Home.jsx`, `RecipeDetail.jsx`, `Favorites.jsx`)

Backend notes
- The backend server is in the repository at `backend/`. It uses Node/Express and exposes recipe endpoints under `/api/recipes`.
- Start the backend before interacting with features that require data: from the project root run `cd backend; npm install; npm run dev` (or `node server.js`) depending on how it's configured.

Contributing
- Make a branch for your change, open a PR with a clear description, and include any setup or test instructions.

License
- This project does not include a license file in the repo. Add a `LICENSE` file if you want to set a license.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
