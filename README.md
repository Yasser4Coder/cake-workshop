# Cake Website – React

React version of the responsive Cake website (same design and behavior).

## Run

- **Development:** `npm run dev`
- **Build:** `npm run build`
- **Preview build:** `npm run preview`

### Frontend + backend together

1. **Start the backend** (from project root):
   ```bash
   cd backend
   npm install
   # Create .env with MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD, JWT_SECRET (see backend/README.md)
   npm run dev
   ```
2. **Start the frontend** (from project root):
   ```bash
   npm run dev
   ```
3. Open **http://localhost:5173** for the site. Registration form and admin (`/admin/login`, `/admin`) use the backend via the Vite proxy (`/api` → `http://localhost:3001`).
4. For **production**, set `VITE_API_URL` to your backend URL (e.g. `https://api.yoursite.com`) before building.

## Stack

- React 19 + Vite 7
- Same CSS (`src/assets/css/styles.css`) and assets (`public/assets/`)
- Theme (dark/light), scroll-up, active nav link, mobile menu, ScrollReveal animations

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
