# Elementum — Tomorrow should be better than today

A premium, pixel-perfect, and fully responsive React single-page marketing website built for **Elementum** (represented as "Trams" in the internship portal). 

This project showcases clean typography, a harmonized modern design system, interactive micro-animations, and fluid scroll reveal effects.

---

## 🌟 Key Features

1. **Sticky Navigation**: Responsive backdrop-blur header featuring smooth active-link hover underlines, a slide-out mobile drawer menu, and auto-scroll triggers.
2. **Visual Hero**: High-fidelity serif typography with highlighter highlights, custom organic pink background SVG shapes, floating responsive coral triangles, and a circular professional visual crop.
3. **Interactive Progress Timeline**: Step-by-step audit timelines displaying curvy hand-drawn SVG direction indicators and hover-lifting cards.
4. **Interactive Services Hub**: A split two-column services container. Hovering over a service item on the left panel updates the detailed features checklist and overview graphic on the right panel.
5. **Dynamic Testimonial Board**: Centered review slider cards featuring gold star rating badges, floating translucent secondary client avatars, and a large main customer headshot.
6. **Newsletter Subscription**: Custom mint green card containing an integrated capture form with simulated API delays (loading spinners) and a animated success confirmation.
7. **Responsive Mint Footer**: 4-column footer layout (Company, Policies, Follow Us, HQ Location) featuring vector-based social link shifts.

---

## 🛠️ Tech Stack & Architecture

- **Core**: React 19 (Functional Components & Hooks)
- **Styling**: Scoped CSS Modules (to maintain CSS scoping and modular flexibility) + Global CSS Variables
- **Icons**: Lucide React (standardized UI vectors) + Custom inline SVG templates (for brand assets)
- **Animations**: CSS Transitions, Keyframe Animations, and the native **Intersection Observer API** for scroll triggers.
- **Build Tool**: Vite (Extremely fast HMR development and production compiling)

---

## 📁 Folder Structure

```
trams/
├── public/                 # Static assets (Favicons, base icons)
├── src/
│   ├── assets/             # Generated professional images & branding vectors
│   │   ├── hero_image.png
│   │   ├── avatar_main.png
│   │   ├── avatar_left.png
│   │   └── avatar_right.png
│   ├── components/         # Reusable structural components (one file per section)
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Progress.jsx
│   │   ├── Services.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Newsletter.jsx
│   │   └── Footer.jsx
│   ├── styles/             # Scoped CSS modules matching each component
│   │   ├── Navbar.module.css
│   │   ├── Hero.module.css
│   │   ├── Progress.module.css
│   │   ├── Services.module.css
│   │   ├── Testimonials.module.css
│   │   ├── Newsletter.module.css
│   │   ├── Footer.module.css
│   │   └── App.css         # App layout overrides
│   ├── hooks/
│   │   └── useScrollReveal.js # Custom viewport tracker for fade-up animations
│   ├── App.jsx             # Aggregating landing sections
│   ├── index.css           # Global colors, variables, resets, and utility tags
│   └── main.jsx
├── package.json
└── README.md
```

---

## 🚀 Setup & Installation

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### 2. Local Setup
Clone this repository and navigate to the project directory:
```bash
# Go to the workspace directory
cd trams

# Install dependencies
npm install

# Start the local development server
npm run dev
```

### 3. Production Build
Verify code correctness and generate static distribution assets:
```bash
# Build the application
npm run build

# Preview the built project locally
npm run preview
```

---

## 🌐 Deployment to Vercel

This app is pre-configured and ready to deploy on **Vercel** with one click:

1. Push this project to your GitHub repository.
2. Go to the [Vercel Dashboard](https://vercel.com/dashboard) and click **"New Project"**.
3. Import your repository.
4. Set the **Framework Preset** to **Vite**.
5. Click **Deploy**. Vercel will automatically run `npm run build` and serve your compiled assets on a global CDN.
