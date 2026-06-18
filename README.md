# Indoochat Website

The complete marketing website for Indoochat — The World's Most Multilingual Chat App.
Built with React, Vite, Tailwind CSS v4, and Framer Motion.

## Features

- **Beautiful Scroll Animations:** Powered by Framer Motion and custom CSS keyframes.
- **Responsive Design:** Mobile, tablet, and desktop ready.
- **Custom Phone Mockup:** CSS-only phone frame with chat UI inside.
- **Infinite Scrolling Marquee:** Smooth CSS-only scrolling for language pills.
- **Animated Counters:** Number count-up animations for statistics.
- **Strict Brand Colors:** 4 primary colors used strategically.

## Tech Stack

- React 18
- Vite
- Tailwind CSS v4
- TypeScript
- Framer Motion
- Lucide React (Icons)
- React Router DOM

## How to Run

```bash
cd Indoochat_Website
npm install
npm run dev
# Opens at http://localhost:5173
```

## Structure

```
src/
├── components/
│   ├── layout/    # Navbar, Footer
│   └── ui/        # Reusable components (ScrollReveal, Cards, etc.)
├── sections/      # Main page sections (Hero, Features, etc.)
├── App.tsx        # Main layout and routing
├── index.css      # Tailwind base and custom animations
└── main.tsx       # Entry point
```

## Build for Production

```bash
npm run build
```
The output will be in the `dist` directory.
