# Build It Robotics

A responsive single-page web application for **Build It Robotics** — a STEM DIY robot kit catalog with an interactive **Build Bench** cart drawer, kit detail pages, and WhatsApp preorder enquiry flow.

## Tech Stack

- **React 18** + **Vite 6**
- **React Router** (`react-router-dom`) for `/` and `/kit/:id`
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (`lucide-react`) for icons
- **Google Fonts**: `Space Grotesk` (headings/buttons) and `Plus Jakarta Sans` (body)

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173/`).

### Production Build

```bash
npm run build
npm run preview
```

## Features

- **Landing Hero & Catalog**: 12 STEM DIY robot kits with live debounced search, category filters, hover card interactions, and staggered entrance animations.
- **Kit Detail Pages (`/kit/:id`)**: Dedicated product view with hero image, learning highlights (`InfoCards`), quick WhatsApp enquiry, and an inline **Reserve your build** form.
- **Build Bench Drawer**: Persistent `localStorage` cart drawer (`BenchContext` with `useReducer`) supporting add, increment/decrement, item removal, clear bench, focus trap, and `ESC` / backdrop close.
- **WhatsApp Preorder Flow**: Shared `buildWhatsAppLink` helper (`src/utils/whatsapp.js`) with inline validation that opens `wa.me` with a pre-filled enquiry message.
- **Landing Sections**: *Why Behind Robotics?*, interactive *From curiosity to capability* (`BUILD`, `LEARN`, `EXPLORE`, `INNOVATE`) cards, *Build Guide Center*, *Pre-order* section, *FAQ* accordion, and *Footer*.

## Configuration

- Update WhatsApp number and contact email in `src/config.js`.
- Update kit catalog items, descriptions, and images in `src/data/kits.js` (images live in `public/images/`).
