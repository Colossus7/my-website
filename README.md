# 🌐 Owen Maha Putra — 3D Portfolio Website

This is my personal **3D web developer portfolio**, inspired by [Adrian Hajdin’s Mastery JS tutorial](https://www.youtube.com/@javascriptmastery).  
It showcases my skills in **Front-End Development**, **React Three Fiber (Three.js)**, and **GSAP animations** — all brought together in a modern, interactive design.

Live Demo : https://owenmp-portofolio.vercel.app/

---

## 🚀 Tech Stack

- **React.js / Next.js** – framework for building the app  
- **Three.js + React Three Fiber + Drei** – for 3D models and interactions  
- **GSAP** – smooth animations and transitions  
- **Tailwind CSS** – modern responsive styling  
- **Vite / Next.js Build** – optimized build system  
- **Deployed on Vercel**

---

## 💡 Features

- 3D interactive hero section  
- Animated experience timeline and skill cards  
- Smooth scrolling and parallax effects  
- Fully responsive design  
- Easy navigation between sections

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
