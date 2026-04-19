# MedClinic Website

A production-ready medical clinic website built with **Next.js 14** + **Tailwind CSS**, converted from Figma design.

## Folder Structure

```
medclinic/
├── app/
│   ├── globals.css        # Global styles + Tailwind directives + custom component classes
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Home page — assembles all sections
├── components/
│   ├── Header.tsx         # Sticky nav with mobile hamburger menu
│   ├── Hero.tsx           # Full-bleed hero with image + CTA
│   ├── Services.tsx       # 4-column service cards
│   ├── Doctors.tsx        # Doctor profile cards (alternating layout)
│   ├── Expertise.tsx      # Credentials/certifications grid
│   ├── Stats.tsx          # Metrics / proven experience numbers
│   ├── VisitPrep.tsx      # CTA banner strip
│   ├── Values.tsx         # Image grid with highlighted card
│   └── Footer.tsx         # Dark footer with links + contact info
├── public/                # Static assets (favicons, local images)
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Run Locally

### 1. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Start dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm run start
```

---

## Deploy to Vercel

### Option A — Vercel CLI (fastest)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Your site is live in ~60 seconds.

### Option B — GitHub + Vercel Dashboard

1. Push this project to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Done. You get a live `https://your-project.vercel.app` URL

### Option C — Drag & Drop (no account needed)

1. Run `npm run build` locally
2. Drag the `.next` folder to [vercel.com/new](https://vercel.com/new)

---

## Customization Guide

### Change colors
Edit `tailwind.config.js` → `theme.extend.colors.primary` ramp.

### Replace placeholder images
Images are pulled from Unsplash. Replace `src` URLs in each component with your own images in `/public/images/`.

### Update content
Each section is a standalone component — edit the `const` arrays at the top of each file (e.g. `services` in `Services.tsx`, `doctors` in `Doctors.tsx`).

### Add new pages
Create `app/about/page.tsx`, `app/services/page.tsx`, etc. using the same components.
