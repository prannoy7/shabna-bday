# 🎂 Birthday Surprise Website — Shabna

A beautiful, interactive birthday experience website built with React + Vite + Framer Motion.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

---

## 📸 Adding Real Photos

All photos go in the `/public/images/` folder. The filenames are:

| File | Used In |
|------|---------|
| `BIRTHDAY_IMAGE_01.jpg` | Page 2 — Birthday Reveal (full-screen background) |
| `BIRTHDAY_IMAGE_02.jpg` | Page 3 — Sister Message (full-screen background) |
| `MEMORY_IMAGE_01.jpg` | Page 4 — Memories carousel |
| `MEMORY_IMAGE_02.jpg` | Page 4 — Memories carousel |
| `MEMORY_IMAGE_03.jpg` | Page 4 — Memories carousel |
| `MEMORY_IMAGE_04.jpg` | Page 4 — Memories carousel |
| `MEMORY_IMAGE_05.jpg` | Page 4 — Memories carousel |
| `BIRTHDAY_FINAL_IMAGE.jpg` | Page 7 — Final Celebration (full-screen background) |

Simply drop your photos into `/public/images/` with the exact filenames above. The site will automatically use them. No code changes needed!

**Tips for best results:**
- Use portrait or square photos for memory images (3:4 ratio works best)
- Use landscape/widescreen photos for full-screen backgrounds
- Keep file sizes under 2MB each for fast mobile loading
- JPG format recommended (or WebP for better compression)

---

## ✏️ Editing Text

All text is in one file: `src/data/birthdayContent.js`

You can change:
- The intro greeting and teaser
- Birthday headline and subline
- Sister message
- Memory captions
- Birthday wishes
- The personal letter
- Final celebration text

---

## 🏗️ Project Structure

```
src/
├── components/
│   ├── IntroScreen.jsx       — Page 1: The Surprise
│   ├── BirthdayReveal.jsx    — Page 2: Birthday Reveal
│   ├── SisterMessage.jsx     — Page 3: Sister Message
│   ├── Memories.jsx          — Page 4: Photo Memories
│   ├── Wishes.jsx            — Page 5: Birthday Wishes
│   ├── BirthdayLetter.jsx    — Page 6: Personal Letter
│   ├── FinalCelebration.jsx  — Page 7: Final Celebration
│   ├── Decorations.jsx       — Shared: Particles, Hearts, Sparkles, Confetti
│   └── ProgressIndicator.jsx — Shared: Progress dots
├── data/
│   ├── birthdayContent.js    — All text content
│   └── images.js             — Image path configuration
├── App.jsx                   — Main orchestrator + navigation
├── main.jsx                  — React entry point
└── index.css                 — Global styles + design tokens
public/
└── images/                   — Place your photos here
```

---

## 📱 Navigation

- **Mobile**: Swipe up/down to move between sections
- **Desktop**: Scroll wheel, keyboard arrows, or click the dot progress indicator
- **Buttons**: Each section has a "continue" button

---

## 🎨 Design System

Colors and fonts are defined as CSS variables in `src/index.css`:

```css
--cream: #fdf6f0
--blush: #f9e4e4
--pink: #f4b8c1
--rose: #e8899a
--peach: #f5cba7
--champagne: #f0d9b5
--gold: #c9a96e
--brown: #5c3d2e

--font-display: 'Cormorant Garamond'  (headings)
--font-body: 'DM Sans'                (body text)
--font-hand: 'Dancing Script'         (personal accents)
```

---

## 🏭 Production Build

```bash
npm run build
npm run preview
```

The built site will be in the `dist/` folder — just upload it to any static host (Vercel, Netlify, GitHub Pages, etc.).
