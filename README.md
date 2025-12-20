# 🎬 Netflix-GPT Clone

A full-stack Netflix-inspired web application built step-by-step, starting from basic React concepts to authentication, state management, AI-powered recommendations, API integrations, and production deployment.

This project was built incrementally to deeply understand **real-world React architecture**, **authentication flows**, **Redux**, **routing**, **API handling**, and **ML-powered intent-based recommendations**.

---

## 🚀 Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Redux Toolkit
- Tailwind CSS
- Firebase Authentication
- TMDB API

### AI / ML (Development Mode)
- Local LLM (Mistral via Ollama)
- Intent extraction (mood → genres / keywords)

### Deployment
- Vercel (Frontend)

---

## 📅 Project Timeline & Features

### 🟢 Day 1–2: React Foundations
- Project setup using **Vite + React**
- Folder structuring and component-based architecture
- JSX, props, state, conditional rendering
- Understanding React re-renders and hooks

---

### 🟢 Day 3: Routing with React Router
- Installed `react-router-dom`
- Created routes using `<BrowserRouter>`, `<Routes>`, `<Route>`
- Navigation between pages (Login, Browse, BasePage)
- Protected routes using custom `ProtectedRoute`
- Prevented:
  - Logged-in users from visiting `/login`
  - Logged-out users from visiting `/browse`

---

### 🟢 Day 4–5: Authentication (Firebase)
- Firebase project setup
- Email & password authentication
- Login & Signup flows
- Form validation
- Error handling
- Firebase `onAuthStateChanged` listener
- Global auth state synchronization

---

### 🟢 Day 6: Redux State Management
- Redux Toolkit store setup
- Created slices:
  - `userSlice` (auth state + authChecked)
  - `gptSlice` (GPT UI state & results)
- Used `useDispatch` and `useSelector`
- Verified store using **Redux DevTools**
- Solved common Redux pitfalls (mutating state, incorrect returns)

---

### 🟢 Day 7: UI Styling with Tailwind CSS
- Installed and configured Tailwind
- Netflix-style UI:
  - Dark theme
  - Responsive layouts
  - Flexbox & Grid
- Custom utilities:
  - Background overlays
  - Absolute & relative positioning
  - Fullscreen video background
- Shimmer UI for loading states
- Smooth transitions & hover effects

---

### 🟢 Day 8: TMDB API Integration
- Integrated The Movie Database (TMDB) API
- Fetching:
  - Trending movies
  - Popular movies
  - Now Playing
  - Movie trailers
- Dynamic movie lists
- Banner with autoplay background trailer
- Error handling for API failures

---

### 🟢 Day 9: Netflix-like Browse Experience
- Main video container with background trailer
- Secondary movie rows overlapping main section
- Numbered movie cards (Netflix Top 10 style)
- Fixed layout bugs (z-index, overflow, positioning)
- Optimized UI for large screens

---

### 🟢 Day 10–11: GPT / AI Search (ML Integration)
- Implemented GPT Search UI
- User inputs mood-based queries (e.g., “I feel lonely”)
- Local LLM (Mistral) extracts:
  - Genres
  - Keywords
- Converted AI output into TMDB search queries
- Keyword-based movie recommendations
- Shimmer UI while AI search is running
- Clear GPT results functionality
- Handled repeated search bug using keywords

> ⚠️ GPT Search runs in **development mode only** (local LLM).
> Disabled safely in production deployment.

---

### 🟢 Day 12: Advanced Auth & UX Fixes
- Added `authChecked` flag to prevent blank screen
- Solved “UI shows for 1 second then disappears” bug
- Corrected Redux Provider placement
- Implemented loading screens instead of `null` returns
- Ensured Firebase auth does not trigger navigation side-effects

---

### 🟢 Day 13: Demo / Guest Login
- Added “Demo Login” button
- Bypasses authentication
- Injects demo user into Redux
- Allows recruiters to explore app without signup
- Logout works for both real & demo users

---

### 🟢 Day 14: Deployment & Production Hardening
- Fixed Linux case-sensitive import issues
- Cleaned folder naming (`gpt/` vs `GPT/`)
- Removed local-only features for production
- Environment variables handling
- Frontend deployed on **Vercel**
- Final production-safe build

---

## ✨ Key Features Summary

- 🔐 Firebase Authentication (Login / Signup / Logout)
- 🧠 Redux global state management
- 🔁 Protected routing
- 🎥 Netflix-style video banner with autoplay trailer
- 🎞️ Dynamic movie rows using TMDB API
- 🔍 GPT-powered mood-based movie search (dev mode)
- 💫 Shimmer loading UI
- 👤 Demo / Guest Login
- 🎨 Tailwind CSS responsive Netflix UI
- 🚀 Production deployment on Vercel

---

## 🧠 Learning Outcomes

- Real-world React architecture
- Redux best practices
- Auth lifecycle management
- Avoiding blank-screen bugs
- Handling async data & loading states
- API integration & error handling
- Case-sensitive build issues (Linux vs macOS)
- Production deployment workflows

---

## 📌 Notes
- GPT / AI search works only in development mode
- Backend & LLM not deployed in production
- This project focuses on **frontend engineering depth**

---

## 👨‍💻 Author
Built with persistence, debugging, and learning-first mindset.

---