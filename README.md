# Games Wiki

A professional, modern games wiki built with React + Vite + Tailwind CSS.

## Project Structure

```
gameswiki/
├─ index.html            # HTML entry point
├─ package.json          # Dependencies & scripts
├─ vite.config.js        # Vite configuration
├─ tailwind.config.js    # Tailwind CSS customization
├─ postcss.config.js     # PostCSS + Autoprefixer
└─ src/
   ├─ main.jsx          # React root with BrowserRouter
   ├─ App.jsx           # Navigation, footer, layout
   ├─ data/             # Game data
   │  └─ games.js        # 10 curated games with full statistics
   ├─ Pages/            # Page components
   │  ├─ Home.jsx       # Search + game grid
   │  └─ GameDetail.jsx  # Individual game detail page
   └─ components/       # Reusable UI components
      ├─ GameCard.jsx   # Game summary card
      └─ SearchBar.jsx  # Search + filter controls
```

## Features

- **Search & Filter**: Search games by title, filter by genre and platform
- **10 Professionally Detailed Games** with:
  - Full descriptions and key stats
  - System requirements (minimum & recommended)
  - Screenshots and header images
  - Developer, publisher, release date, genres, platforms
  - Metacritic scores and pricing
- **Responsive Design**: Grid layout adapts from 1-3 columns
- **Dark Mode Friendly**: Color palette supports both light and dark themes
- **Semantic HTML**: Proper heading hierarchy, accessible forms
- **React Router**: Navigation between home and detail pages

## Games Included

1. The Witcher 3: Wild Hunt
2. Elden Ring
3. Baldur's Gate 3
4. Cyberpunk 2077
5. Red Dead Redemption 2
6. God of War Ragnarök
7. Hollow Knight
8. Hades
9. Disco Elysium: The Final Cut
10. Sekiro: Shadows Die Twice

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Technology Stack

- **React 18** with React Router for navigation
- **Vite** for fast development and building
- **Tailwind CSS 3** with custom color palette (primary: #0ea5e9, dark mode support)
- **PostCSS** with Autoprefixer for cross-browser compatibility

## Design Highlights

- Professional color system with primary (#0ea5e9) and dark mode variants
- Inter font for modern, readable typography
- Rounded card designs with subtle shadows and hover transitions
- Accessible form controls with proper labeling
- Responsive grid that adapms to mobile, tablet, and desktop
- Consistent spacing and typography scale