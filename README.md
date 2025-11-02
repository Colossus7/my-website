# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## How to run the project locally (localhost)

Prerequisites:
- Node.js 18 or 20 installed (https://nodejs.org). On Windows, use PowerShell or CMD.

Steps:
1) Install dependencies
   - PowerShell/CMD:
     npm install

2) Start the dev server
   - PowerShell/CMD:
     npm run dev

3) Open the app
   - Vite will print a URL like:
     Local:   http://localhost:5173/
   - Open that address in your browser. If 5173 is busy, Vite will choose another port and print it.

Build and preview (optional):
- Create a production build:
  npm run build
- Preview the built app locally:
  npm run preview
  Then open the printed http://localhost:4173/ (default).

Troubleshooting (Windows):
- If Windows Firewall prompts appear on first run, click Allow access.
- Port already in use error: either close the other app, or set a new port:
  npx vite --port 5174
- If npm is not recognized, reinstall Node.js and reopen your terminal.
