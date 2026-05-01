# Open Haus

A real estate showing marketplace landing page. Tour homes without signing a buyer-agent contract.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **lucide-react** icons
- Static export for Cloudflare Pages

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Tailwind + CSS variables
│   ├── layout.tsx         # Root layout with SEO metadata
│   └── page.tsx           # Landing page (assembles all sections)
└── components/
    ├── Navbar.tsx          # Fixed top nav with mobile menu
    ├── Hero.tsx            # Headline + address search
    ├── AddressSearchMock.tsx # Mock address input form
    ├── HowItWorks.tsx     # 4-step explainer
    ├── BenefitCards.tsx    # Buyer + Agent benefit grids
    ├── MarketplaceExplanation.tsx # Platform positioning
    ├── LaunchMarket.tsx   # Miami launch markets
    ├── WaitlistForm.tsx   # Lead capture form (local state)
    ├── FAQ.tsx            # Accordion FAQ
    └── Footer.tsx         # Footer with links + disclaimer
```

## Build & Deploy to Cloudflare Pages

### Static Export

The site is configured for static export (`output: "export"` in `next.config.ts`), which produces a fully static site compatible with any static hosting provider including Cloudflare Pages.

### Build

```bash
npm run build
```

This outputs to the `out/` directory.

### Deploy to Cloudflare Pages

**Option 1: Git integration (recommended)**

1. Push your repo to GitHub or GitLab
2. Go to [Cloudflare Pages dashboard](https://dash.cloudflare.com/?to=/:account/pages)
3. Create a new project and connect your repo
4. Set build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Node.js version:** 20 (set via environment variable `NODE_VERSION=20`)
5. Deploy

**Option 2: Direct upload via Wrangler**

```bash
# Install Wrangler globally (if not already)
npm install -g wrangler

# Authenticate
wrangler login

# Build the site
npm run build

# Deploy
npx wrangler pages deploy out --project-name=open-haus
```

### Preview locally

```bash
npm run build
npx wrangler pages dev out
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build static export to `out/` |
| `npm run lint` | Run ESLint |
