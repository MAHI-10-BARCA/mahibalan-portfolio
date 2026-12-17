# Mahibalan G — Personal Developer Portfolio

A modern, dark-themed personal developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Motion**, and **Lucide Icons**.

## Features

- **Editorial Dark UI**: Deep obsidian theme (`#09090B`) with restrained indigo/cyan accents, clean visual hierarchy, and balanced spacing across desktop, tablet, and mobile viewports.
- **Interactive Hero Workbench**: Developer code preview with switchable `engineer.ts`, `focus.json`, and `stack.sh` tabs.
- **Sticky Navigation & Scroll Spy**: Active section highlighting, scroll progress indicator, smooth section scrolling, and an accessible mobile drawer.
- **Structured Portfolio Sections**:
  - **About Me** with academic profile dossier (B.Tech IT, MIT, Anna University)
  - **Technical Skills** organized into 6 clean categories
  - **Featured Projects** with custom architectural CSS/SVG previews (*Hospital Management System*, *PartyHub*, *Football Penalty Kick Prediction System*, *Secure Image Steganography*)
  - **Certifications** showcase
  - **Validated Contact Form** with `mailto:` fallback and optional serverless endpoint support (`VITE_CONTACT_FORM_ENDPOINT`)
- **Resume Integration**: Direct download served from `public/Mahibalan_G_Resume.pdf`.
- **Accessibility & Performance**: Semantic landmarks, keyboard navigation, reduced-motion support (`MotionConfig`), and optimized static assets.

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4
- **Animations**: Motion (`motion/react`)
- **Icons**: Lucide React

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Typecheck
npm run typecheck

# Build for production
npm run build

# Preview production build
npm run preview
```

## Optional Contact Form Backend

By default, submitting the contact form opens the visitor's email client with a pre-filled `mailto:` draft. To enable direct form submission (for example, via Formspree or Web3Forms):

1. Copy `.env.example` to `.env`.
2. Set `VITE_CONTACT_FORM_ENDPOINT` to your form endpoint URL.
3. Rebuild or restart the dev server.

## Author

**Mahibalan G**
- GitHub: [MAHI-10-BARCA](https://github.com/MAHI-10-BARCA)
- LinkedIn: [mahibalan-govindarasu](https://linkedin.com/in/mahibalan-govindarasu-a5a36a216)
- Email: mahiabalan.g.2006@gmail.com
