# Phase 1: Foundation & Performance Infrastructure - Research

**Researched:** 2026-01-22
**Domain:** Next.js 15 Setup, Glassmorphism Design System, Vercel Deployment, Performance Budgets
**Confidence:** HIGH

## Summary

Phase 1 establishes the performance-first foundation for the portfolio. Research confirms the recommended approach: Next.js 15 with TypeScript, Tailwind CSS 4 for the glassmorphism design system, and Vercel deployment with Speed Insights for continuous performance monitoring. The critical insight is that glassmorphism performance must be architected from day one - backdrop-filter is GPU-intensive and compounds with other features. Establishing performance budgets (LCP < 2.5s, INP < 100ms, CLS < 0.1) and monitoring infrastructure before adding features prevents the "performance death spiral" identified in project research.

The glassmorphism implementation requires careful attention: dark backgrounds need ambient gradients for the glass effect to be visible, blur radius should be kept at 8px maximum on mobile, and the number of backdrop-filtered elements should be limited to 2-3 per viewport. Inter font via next/font provides zero-layout-shift typography. Vercel Speed Insights provides real-user monitoring without additional configuration beyond adding the SpeedInsights component.

**Primary recommendation:** Use `npx create-next-app@latest --yes` for defaults (TypeScript, Tailwind, App Router, Turbopack), add glassmorphism utilities via CSS variables in globals.css, enable Vercel Speed Insights in root layout, and implement Lighthouse CI in GitHub Actions for automated performance budget enforcement.

## Standard Stack

The established libraries/tools for this phase:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | 15.5+ (or @latest) | React framework with App Router | Industry standard, stable App Router, React Server Components, built-in TypeScript/Tailwind support. `create-next-app@latest --yes` includes all defaults. |
| TypeScript | 5.1.3+ (5.9.3 recommended) | Type safety | Required minimum for async Server Components. Next.js 15.5 added auto-generated PageProps/LayoutProps types. |
| Tailwind CSS | 4.1+ | Utility-first CSS with glassmorphism utilities | Excellent for glassmorphism (backdrop-blur, bg-opacity utilities). 10x faster builds with Oxide engine. |
| Vercel | Platform | Deployment & hosting with Speed Insights | Zero-config deployment, Edge Functions, built-in performance monitoring. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| @vercel/speed-insights | Latest | Real-user performance monitoring | Add to root layout for Core Web Vitals tracking |
| @tailwindcss/postcss | 4.x | PostCSS plugin for Tailwind 4 | Required for Tailwind CSS 4 setup |
| next/font | Built-in | Font optimization (Inter, local fonts) | Use for Inter Google font - zero layout shift, self-hosted |
| clsx | 2.x | Conditional class composition | Cleaner className logic in components |
| tailwind-merge | 2.x | Merge conflicting Tailwind classes | Handle style overrides in reusable components |

### Development
| Tool | Purpose | Notes |
|------|---------|-------|
| ESLint | Code quality | Next.js 15+ uses flat config format (`eslint.config.mjs`). Extend 'next/core-web-vitals'. |
| Prettier | Code formatting | Use `eslint-config-prettier` and `prettier-plugin-tailwindcss` for class sorting. |
| Turbopack | Fast bundler | Default in `create-next-app@latest`. 10x faster Fast Refresh than Webpack. |
| Lighthouse CI | Automated performance testing | GitHub Action for enforcing performance budgets in CI/CD. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Tailwind CSS | CSS Modules | Less rapid iteration, no utility-first approach. Use CSS Modules only if team unfamiliar with Tailwind. |
| Vercel Speed Insights | Lighthouse CI only | Speed Insights provides real-user data (RUM); Lighthouse CI provides lab data. Use both. |
| Inter (Google Font) | SF Pro Display (local) | SF Pro requires font license and local hosting. Inter is open source, similar aesthetic. |

**Installation:**
```bash
# Create Next.js 15 project with all defaults (TypeScript, Tailwind, App Router, Turbopack)
npx create-next-app@latest portfolio --yes

# Additional dependencies
npm install @vercel/speed-insights clsx tailwind-merge

# Dev dependencies
npm install -D eslint-config-prettier prettier prettier-plugin-tailwindcss
```

## Architecture Patterns

### Recommended Project Structure
```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout (fonts, SpeedInsights, base styles)
│   ├── page.tsx            # Homepage (Phase 1: simple placeholder)
│   ├── globals.css         # Global styles + glassmorphism utilities
│   └── favicon.ico
├── components/
│   ├── ui/                 # Base UI components
│   │   ├── GlassCard.tsx   # Glassmorphism card wrapper
│   │   ├── Button.tsx      # Button with hover effects
│   │   └── Container.tsx   # Max-width container
│   └── layout/             # Layout components
│       ├── Header.tsx      # Navigation header
│       ├── Footer.tsx      # Site footer
│       └── Navigation.tsx  # Nav menu
├── lib/
│   └── utils.ts            # cn() helper for class merging
├── public/
│   └── fonts/              # Local fonts (if using SF Pro)
├── .env.example            # Environment variables template
├── .env.local              # Local environment variables (gitignored)
├── postcss.config.mjs      # PostCSS config for Tailwind 4
├── tailwind.config.ts      # Tailwind configuration (optional for v4)
├── next.config.js          # Next.js configuration
├── lighthouserc.json       # Lighthouse CI configuration
└── .github/
    └── workflows/
        └── lighthouse.yml  # Lighthouse CI GitHub Action
```

### Pattern 1: Root Layout with Design System Foundation
**What:** Configure fonts, global styles, and analytics in root layout
**When to use:** Every Next.js App Router project - this is the foundation
**Example:**
```typescript
// app/layout.tsx
import { Inter } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata = {
  title: 'Developer Portfolio',
  description: 'Hardware + Software + AI Integration',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="bg-background text-foreground antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <SpeedInsights />
      </body>
    </html>
  )
}
```

### Pattern 2: Glassmorphism Design Tokens via CSS Variables
**What:** Define dark mode glassmorphism colors and effects as CSS variables
**When to use:** Phase 1 foundation - enables consistent design system across all components
**Example:**
```css
/* app/globals.css */
@import "tailwindcss";

:root {
  /* Dark mode palette (DESIGN-01) */
  --background: #0a0a0a;
  --surface: rgba(20, 20, 20, 0.6);
  --surface-elevated: rgba(30, 30, 30, 0.8);
  --primary: #00d9ff;
  --primary-hover: #00b8d9;
  --foreground: #ffffff;
  --foreground-muted: rgba(255, 255, 255, 0.7);

  /* Glassmorphism effects (DESIGN-02, DESIGN-03) */
  --glass-blur: 8px;
  --glass-border: rgba(255, 255, 255, 0.1);
  --glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);

  /* Animation timing (DESIGN-09) */
  --transition-fast: 0.2s ease-out;
  --transition-normal: 0.3s ease-out;
  --transition-slow: 0.5s ease-out;
}

/* Ambient gradient for dark glassmorphism background */
body {
  background: var(--background);
  background-image:
    radial-gradient(ellipse at 20% 30%, rgba(0, 217, 255, 0.15) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 70%, rgba(138, 43, 226, 0.1) 0%, transparent 50%);
}

/* Glassmorphism utility class */
.glass {
  background: var(--surface);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  border: 1px solid var(--glass-border);
  border-radius: 1rem; /* rounded-2xl */
  box-shadow: var(--glass-shadow);
}

/* Fallback for browsers without backdrop-filter */
@supports not (backdrop-filter: blur(8px)) {
  .glass {
    background: rgba(20, 20, 20, 0.95);
  }
}

/* Mobile optimization - reduce blur for performance */
@media (max-width: 768px) {
  :root {
    --glass-blur: 4px;
  }
}
```

### Pattern 3: Reusable GlassCard Component
**What:** Server Component wrapper for glassmorphism styling
**When to use:** All cards, panels, and elevated surfaces
**Example:**
```typescript
// components/ui/GlassCard.tsx
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass',
        hover && 'transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]',
        className
      )}
    >
      {children}
    </div>
  )
}
```

### Pattern 4: Class Merge Utility
**What:** Helper function to merge Tailwind classes safely
**When to use:** All component className props to allow overrides
**Example:**
```typescript
// lib/utils.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### Pattern 5: Hover Effects with Smooth Transitions
**What:** Consistent hover effect pattern for interactive elements (DESIGN-07)
**When to use:** Buttons, cards, links - any interactive element
**Example:**
```typescript
// components/ui/Button.tsx
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function Button({ className, variant = 'primary', ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        // Base styles
        'px-6 py-3 rounded-2xl font-medium',
        // Transition (DESIGN-09)
        'transition-all duration-300 ease-out',
        // Hover effects (DESIGN-07)
        'hover:scale-[1.02] hover:shadow-lg',
        // Variants
        variant === 'primary' && 'bg-primary text-background hover:bg-primary-hover',
        variant === 'secondary' && 'glass hover:bg-surface-elevated',
        variant === 'ghost' && 'hover:bg-white/5',
        className
      )}
      {...props}
    />
  )
}
```

### Anti-Patterns to Avoid
- **Too many backdrop-filter elements:** Limit to 2-3 elements per viewport. Each adds GPU load.
- **Animating backdrop-filter directly:** Never transition blur value. Only animate transform, opacity, shadow.
- **High blur values on mobile:** Keep blur at 4-8px maximum. 20px+ causes frame drops.
- **Missing -webkit-prefix:** Safari versions before 17 need `-webkit-backdrop-filter`.
- **No fallback for unsupported browsers:** Always provide solid background fallback.

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Class merging | Manual string concatenation | `tailwind-merge` + `clsx` | Edge cases with conflicting classes, variant handling |
| Font loading | Manual `<link>` tags | `next/font` | Layout shift prevention, automatic optimization, self-hosting |
| Performance monitoring | Manual lighthouse runs | Vercel Speed Insights + Lighthouse CI | Real-user data vs lab data, automated enforcement |
| Dark mode | CSS media query only | CSS variables with system preference | Consistent theming, easier customization |
| Responsive breakpoints | Custom media queries | Tailwind responsive prefixes | Consistent across team, well-tested |

**Key insight:** The glassmorphism design system appears simple (just add backdrop-blur) but has significant performance and browser compatibility gotchas. Use the patterns above rather than inventing new approaches.

## Common Pitfalls

### Pitfall 1: Glassmorphism Performance on Mobile
**What goes wrong:** Scrolling becomes janky, frame rate drops below 30fps on older devices
**Why it happens:** backdrop-filter is GPU-intensive, especially with high blur values or many elements
**How to avoid:**
- Limit blur to 8px on desktop, 4px on mobile
- Maximum 2-3 glassmorphism elements per viewport
- Never animate the backdrop-filter property itself
- Test on real mid-range devices (3+ year old phones)
- Use `will-change: transform` sparingly for animated elements
**Warning signs:** Lighthouse performance score drops on mobile, Chrome DevTools shows long paint times

### Pitfall 2: No Performance Budget Enforcement
**What goes wrong:** Performance degrades gradually, only noticed after months of features
**Why it happens:** "We'll optimize later" mindset, no automated checks
**How to avoid:**
- Set up Lighthouse CI in GitHub Actions from day one
- Configure assertions to fail builds if LCP > 2.5s or score < 90
- Enable Vercel Speed Insights to monitor real users
- Review performance dashboard weekly during development
**Warning signs:** No CI checks for performance, only manual Lighthouse runs

### Pitfall 3: Font Flash (FOUT/FOIT)
**What goes wrong:** Text briefly shows system font or invisible text, then jumps to custom font
**Why it happens:** Font loaded via `<link>` or CDN, not optimized
**How to avoid:**
- Always use `next/font` for Google Fonts (Inter)
- Set `display: 'swap'` in font configuration
- Use font variable (`--font-inter`) for Tailwind integration
**Warning signs:** Layout shift on page load, CLS > 0.1 in metrics

### Pitfall 4: Ambient Gradient Missing for Dark Glassmorphism
**What goes wrong:** Glass cards appear as solid dark rectangles, no frosted effect visible
**Why it happens:** Glassmorphism needs something to blur - solid black backgrounds have nothing to distort
**How to avoid:**
- Add subtle ambient gradients to body background (cyan/purple orbs)
- Ensure gradient colors are visible (15-20% opacity)
- Test glass effect by toggling backdrop-filter in DevTools
**Warning signs:** Glass cards look identical to regular dark cards

### Pitfall 5: Missing CSS Variable Fallbacks
**What goes wrong:** Styles break in older browsers, inconsistent appearance
**Why it happens:** CSS variables without fallback values, backdrop-filter not supported
**How to avoid:**
- Use `@supports` query for backdrop-filter
- Provide high-opacity solid background as fallback
- Test in Firefox (weaker backdrop-filter support)
**Warning signs:** Broken layouts in Safari 16 or older Firefox

## Code Examples

Verified patterns from official sources:

### Next.js 15 Project Creation
```bash
# Source: https://nextjs.org/docs/app/getting-started/installation
# Creates project with TypeScript, Tailwind, ESLint, App Router, Turbopack
npx create-next-app@latest portfolio --yes
```

### Tailwind CSS 4 Configuration
```javascript
// postcss.config.mjs
// Source: https://tailwindcss.com/docs/guides/nextjs
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
export default config;
```

```css
/* app/globals.css */
/* Source: https://tailwindcss.com/docs/guides/nextjs */
@import "tailwindcss";

/* Custom CSS variables and utilities added after import */
```

### Font Configuration with Tailwind Integration
```typescript
// app/layout.tsx
// Source: https://nextjs.org/docs/app/getting-started/fonts
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter', // CSS variable for Tailwind
})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      {/* ... */}
    </html>
  )
}
```

### Vercel Speed Insights Setup
```typescript
// app/layout.tsx
// Source: https://vercel.com/docs/speed-insights/quickstart
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
```

### Lighthouse CI Configuration
```json
// lighthouserc.json
// Source: https://web.dev/articles/lighthouse-ci
{
  "ci": {
    "collect": {
      "startServerCommand": "npm run start",
      "startServerReadyPattern": "ready on",
      "url": ["http://localhost:3000"],
      "numberOfRuns": 3
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "categories:accessibility": ["warn", { "minScore": 0.9 }],
        "first-contentful-paint": ["error", { "maxNumericValue": 2000 }],
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1 }]
      }
    },
    "upload": {
      "target": "temporary-public-storage"
    }
  }
}
```

### GitHub Actions Lighthouse CI Workflow
```yaml
# .github/workflows/lighthouse.yml
# Source: https://github.com/treosh/lighthouse-ci-action
name: Lighthouse CI
on: [push, pull_request]

jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Run Lighthouse CI
        uses: treosh/lighthouse-ci-action@v12
        with:
          configPath: './lighthouserc.json'
          uploadArtifacts: true
          temporaryPublicStorage: true
```

### Environment Variables Template
```bash
# .env.example
# Source: https://vercel.com/docs/environment-variables

# Vercel (auto-populated in Vercel deployments)
VERCEL_ENV=development

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Analytics (optional, Vercel Speed Insights works without config)
# NEXT_PUBLIC_VERCEL_ANALYTICS_ID=

# Future phases will add:
# SANITY_PROJECT_ID=
# SANITY_DATASET=
# N8N_WEBHOOK_URL=
```

### Responsive Header Component
```typescript
// components/layout/Header.tsx
'use client'

import Link from 'next/link'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-semibold text-primary transition-colors hover:text-primary-hover"
        >
          Portfolio
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-foreground-muted transition-colors duration-300 hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Mobile Navigation */}
        <div
          className={cn(
            'absolute top-full left-0 right-0 glass md:hidden',
            'transition-all duration-300',
            isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
          )}
        >
          <ul className="flex flex-col p-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-3 text-foreground-muted transition-colors hover:text-foreground"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| FID (First Input Delay) | INP (Interaction to Next Paint) | March 2024 | INP is the third Core Web Vital now. Budget is < 100ms for INP, not FID. |
| Tailwind CSS 3.x config | Tailwind CSS 4.x with @import | Jan 2025 | No tailwind.config.ts needed for basic setup. Use `@import "tailwindcss"` in CSS. |
| Webpack bundler | Turbopack (default) | Next.js 15+ | 10x faster Fast Refresh. Enabled by default with `create-next-app --yes`. |
| Manual font hosting | next/font built-in | Next.js 13+ | Zero-config font optimization, no external requests, no layout shift. |
| Google Fonts CDN | Self-hosted via next/font | Next.js 13+ | Better privacy, better performance, no external network requests. |

**Deprecated/outdated:**
- **FID metric:** Replaced by INP (Interaction to Next Paint) as of March 2024. Update performance budgets accordingly.
- **tailwind.config.js for basic setup:** Tailwind 4 uses CSS-first configuration. Config file optional.
- **Manual Lighthouse runs:** Use Lighthouse CI in GitHub Actions for automated enforcement.

## Open Questions

Things that couldn't be fully resolved:

1. **Exact blur radius threshold for mobile performance**
   - What we know: Lower blur (4-8px) is safer than high blur (20px+)
   - What's unclear: Exact threshold where frame rate drops on mid-range devices
   - Recommendation: Start with 8px desktop / 4px mobile, test on real devices in Phase 1, adjust based on actual performance data

2. **SF Pro Display licensing for web**
   - What we know: Inter is a close alternative, open source, no licensing concerns
   - What's unclear: Whether SF Pro can be legally used for personal portfolio
   - Recommendation: Use Inter font - it's the safe choice and has similar aesthetics to SF Pro

3. **Lighthouse CI vs Vercel Speed Insights priority**
   - What we know: Lighthouse CI = lab data (controlled tests), Speed Insights = real user data (RUM)
   - What's unclear: Which should trigger build failures
   - Recommendation: Use both - Lighthouse CI for CI/CD gates, Speed Insights for production monitoring

## Sources

### Primary (HIGH confidence)
- [Next.js Installation Docs](https://nextjs.org/docs/app/getting-started/installation) - Project creation with --yes flag defaults
- [Tailwind CSS Next.js Guide](https://tailwindcss.com/docs/guides/nextjs) - Tailwind 4 setup with PostCSS
- [Next.js Font Optimization](https://nextjs.org/docs/app/getting-started/fonts) - Inter and local font configuration
- [Vercel Speed Insights Quickstart](https://vercel.com/docs/speed-insights/quickstart) - SpeedInsights component setup
- [Vercel Speed Insights Metrics](https://vercel.com/docs/speed-insights/metrics) - Core Web Vitals explanation (INP replaces FID)
- [Vercel Environment Variables](https://vercel.com/docs/environment-variables) - .env.example best practices

### Secondary (MEDIUM confidence)
- [Lighthouse CI Action](https://github.com/treosh/lighthouse-ci-action) - GitHub Action for performance testing
- [Lighthouse CI Performance Monitoring](https://web.dev/articles/lighthouse-ci) - Configuration and assertions
- [Glassmorphism with Tailwind CSS](https://flyonui.com/blog/glassmorphism-with-tailwind-css/) - Implementation patterns
- [Dark Glassmorphism 2026](https://medium.com/@developer_89726/dark-glassmorphism-the-aesthetic-that-will-define-ui-in-2026-93aa4153088f) - Ambient gradient technique
- [Tailwind CSS Hover Effects](https://dev.to/ruqaiya_beguwala/day-14-animate-on-hover-with-tailwind-css-scale-rotate-and-more-2eip) - Scale and transition patterns
- [CSS Backdrop-Filter Performance](https://blog.openreplay.com/creating-blurred-backgrounds-css-backdrop-filter/) - GPU optimization techniques
- [Next.js Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages) - Root layout structure

### Tertiary (LOW confidence)
- Shadcn/ui backdrop-filter issues (GitHub issue #327) - Reports of performance problems with glass effects
- Community reports on blur radius thresholds - Anecdotal, needs validation with real device testing

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Verified against official Next.js 15, Tailwind 4, Vercel documentation
- Architecture patterns: HIGH - Based on official Next.js App Router documentation and established patterns
- Glassmorphism implementation: MEDIUM - Patterns verified but exact performance thresholds need device testing
- Performance budgets: HIGH - INP metric confirmed as Core Web Vital replacement for FID

**Research date:** 2026-01-22
**Valid until:** 2026-02-22 (30 days - stable technologies, unlikely to change)
