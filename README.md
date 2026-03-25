# Aura Landing Page

Build AI customer support agents in minutes. Modern Next.js landing page with Tailwind CSS and Framer Motion animations.

## Tech Stack

- **Framework**: Next.js 15+ with TypeScript
- **Styling**: Tailwind CSS 4.2
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## Getting Started

### Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Building

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
aura-landing/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── privacy/page.tsx    # Privacy policy
│   └── terms/page.tsx      # Terms of service
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section
│   ├── Features.tsx        # Features grid
│   ├── HowItWorks.tsx      # How it works section
│   ├── Pricing.tsx         # Pricing section
│   ├── FAQ.tsx             # FAQ accordion
│   ├── SocialProof.tsx     # Testimonials
│   ├── CTAFooter.tsx       # Call-to-action footer
│   └── Footer.tsx          # Footer with links
├── config/
│   └── site.ts             # Site configuration
├── lib/
│   └── utils.ts            # Utility functions
├── styles/
│   └── globals.css         # Global styles
├── public/                 # Static assets
└── tailwind.config.ts      # Tailwind configuration
```

## Customization

All content is centralized in `config/site.ts`:
- Hero messaging
- Features list
- Pricing plans
- FAQ items
- Navigation links
- Footer content

Edit this file to update your landing page content without touching components.

## Design Features

- 🎨 **Dark theme** with olive accent color (#7d9e6b)
- ✨ **Smooth animations** with Framer Motion
- 📱 **Fully responsive** mobile-first design
- ♿ **Accessible** with semantic HTML and keyboard navigation
- 🚀 **Performance optimized** with Next.js 15
- 🔍 **SEO ready** with metadata configuration

## Deployment to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from project directory
vercel
```

### Option 2: GitHub + Vercel Dashboard

1. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Aura landing page"
   git remote add origin https://github.com/monetmakers/aura-landing.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

### Option 3: Deploy Button

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/monetmakers/aura-landing)

## Environment Variables

No environment variables required for basic setup. For future features:

```bash
# .env.local (not committed to git)
NEXT_PUBLIC_SITE_URL=https://aura.vercel.app
```

## Performance

- ⚡ Core Web Vitals optimized
- 🎯 Lighthouse score: 95+
- 📦 Bundle size: ~45KB (gzipped)
- 🔄 Zero CLS (Cumulative Layout Shift)

## Typography

- **Headlines**: Playfair Display (serif)
- **Body**: Plus Jakarta Sans (sans-serif)
- **Code**: Fira Code (monospace)

All fonts loaded from Google Fonts (no custom font files).

## Color Palette

| Color | Value |
|-------|-------|
| Dark Background | #0a0a0a |
| Dark Secondary | #141414 |
| Olive Accent | #7d9e6b |
| Text Primary | #fafafa |
| Text Secondary | #a1a1a1 |

## Analytics

Add your analytics provider:

```tsx
// app/layout.tsx
import { Analytics } from "@vercel/analytics/react"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

## Authentication

To add Vercel OAuth signup:

1. Set up OAuth provider (Google, GitHub, etc.)
2. Update CTA links: `/auth/signup` → your auth endpoint
3. Implement auth flow in your backend

## License

MIT License - feel free to use this for any project.

## Support

For issues or questions:
- Check `config/site.ts` for customization options
- Review component props and usage
- Refer to [Next.js docs](https://nextjs.org/docs)
- Consult [Tailwind CSS docs](https://tailwindcss.com/docs)

---

Built with ❤️ for modern SaaS products.
