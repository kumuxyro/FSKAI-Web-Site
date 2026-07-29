# Funakoshi Shotokan Karate Association International (FSKAI)
## Official Full-Stack Web Platform

Dedicated to President & Chief Instructor **Sensei Sunil Gavaskar**.

---

## 🚀 Architecture Overview

This single repository integrates both the **React + TypeScript + Tailwind CSS** frontend and the **Node.js + Express** backend in a clean, unified full-stack architecture.

```
/
├── frontend/             # React 19 + Vite + Tailwind CSS Frontend Application
│   └── src/
│       ├── components/   # Reusable UI components & image system
│       ├── pages/        # Application routes and views
│       ├── constants/    # Academy metadata & image asset catalog
│       ├── data/         # Karate knowledge base, stories & events
│       └── main.tsx      # React DOM entry point
├── backend/              # Express API Server
│   ├── controllers/      # Route controllers for academy data & registrations
│   ├── routes/           # Express router endpoints (/api/*)
│   └── server.ts         # Express server entry point
├── public/               # Static SEO assets (robots.txt, sitemap.xml)
├── package.json          # Root single dependency & script manager
├── vite.config.ts        # Vite configuration with API proxying
└── README.md             # Platform documentation & execution guide
```

---

## 🛠️ Quick Start Instructions

You only need **Node.js 18+** installed on your machine.

### 1. Install Dependencies

In the root directory, run:

```bash
npm install
```

This installs all dependencies for both the frontend and backend in one single step.

---

### 2. Run Development Server

To launch both the **Express Backend** and **React Frontend** simultaneously:

```bash
npm run dev
```

This single command utilizes `concurrently` to automatically start:
- 🟢 **Backend API Server**: Runs on `http://localhost:5000`
- 🔴 **Frontend Web Application**: Runs on `http://localhost:3000`
- 🔄 **API Proxy**: Frontend calls to `/api/*` are seamlessly proxied to `http://localhost:5000`.

---

### 3. Production Build & Execution

To create an optimized production build and launch the bundled full-stack app:

```bash
npm run build
npm start
```

---

## 📡 Backend API Endpoints

- `GET /api/health` - Backend server status & health check.
- `GET /api/academy` - Retrieve official FSKAI academy information, dojo statistics, and program details.
- `POST /api/contact/trial` - Submit a new student trial lesson registration.
- `POST /api/newsletter` - Subscribe to official FSKAI announcements and martial arts gazette.

---

## 🥋 Key Features

- **Master Tribute**: Built in honor of Sensei Sunil Gavaskar's leadership in Shotokan Karate.
- **Centralized Image System**: Standardized `ResponsiveImage`, `HeroImage`, `ProfileImage`, `GalleryImage`, `EventImage`, `AchievementImage`, and `ImageLightbox` components in `frontend/src/components/common/image/`.
- **Interactive Lightbox**: Full-screen photo gallery viewer with zoom controls, keyboard navigation (Arrow keys, Esc, +/-), and metadata overlays.
- **Full Responsiveness**: Optimized across 320px mobile up to 1920px ultra-wide screens.
- **Accessibility & SEO**: Semantic HTML, ARIA dialogs, focus management, Open Graph metadata, `robots.txt`, and `sitemap.xml`.

---

*Designed & Developed with Respect by Kumar*
