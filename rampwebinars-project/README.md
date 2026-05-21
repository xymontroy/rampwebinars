# RampWebinars — Landing Page

A premium, dark-mode landing page for a webinar events platform. Built with React + Vite.

![Brand Colors](https://img.shields.io/badge/Primary-%23E4F222-E4F222) ![Brand Colors](https://img.shields.io/badge/Base-%23000000-000000)

---

## Features

- **Hero Section** — Bold headline with staggered entry animations and live stats
- **Featured Event Banner** — Live event indicator with real-time countdown timer
- **Upcoming Webinars** — Card grid with color-coded tags and hover effects
- **Past Archive** — Filterable grid with category buttons and replay options
- **Why Attend** — Six benefit cards with icons
- **Testimonials** — Auto-rotating carousel with dot navigation
- **Speakers Showcase** — Profile cards with specialties
- **Registration CTA** — Conversion-focused section with dual CTAs
- **Footer** — Newsletter subscription, social links, and navigation

## Tech Stack

- **React 18** — Component-based UI
- **Vite 6** — Fast development and build tool
- **Poppins** — Heading font (Google Fonts)
- **DM Sans** — Body font (Google Fonts)
- **CSS-in-JS** — Inline styles for zero-config styling
- **IntersectionObserver** — Scroll-triggered animations

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Project Structure

```
rampwebinars-project/
├── public/
│   └── favicon.svg              # Brand favicon
├── src/
│   ├── RampWebinarsLanding.jsx  # Main landing page component (all sections)
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles and CSS reset
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and scripts
├── vite.config.js               # Vite configuration
└── README.md                    # This file
```

## Brand Guidelines

| Element          | Value                          |
|------------------|--------------------------------|
| Primary Accent   | `#E4F222` (Electric Yellow)    |
| Base / Background| `#000000` (Black)              |
| Dark Surfaces    | `#0A0A0A`, `#111111`, `#1A1A1A`|
| Text (body)      | `#888888` (Gray)               |
| Text (headings)  | `#FFFFFF` (White)              |
| Heading Font     | Poppins (400–900)              |
| Body Font        | DM Sans (400, 500, 700)        |

## Navigation

All 7 nav links are fully functional with smooth scrolling:

| Nav Link      | Section ID      |
|---------------|-----------------|
| Home          | `#hero`         |
| Events        | `#events`       |
| Archive       | `#archive`      |
| Why Attend    | `#why-attend`   |
| Testimonials  | `#testimonials` |
| Speakers      | `#speakers`     |
| Register      | `#register`     |

## Customization

- **Countdown target** — Change the date in `useCountdown("2026-06-15T14:00:00")` in `RampWebinarsLanding.jsx`
- **Webinar data** — Edit the `upcomingWebinars`, `pastWebinars`, `speakers`, and `testimonials` arrays
- **Colors** — Modify the constants at the top of `RampWebinarsLanding.jsx`

## License

Private project. All rights reserved.
