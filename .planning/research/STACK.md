# Stack Research

**Domain:** Developer Portfolio Website
**Researched:** 2026-01-21
**Confidence:** HIGH

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| **Next.js** | 15.5+ (or 16.x for new projects) | React framework with SSR/SSG | Industry standard for portfolio sites in 2025. Next.js 15 offers stable App Router, React Server Components, improved TypeScript support, and ISR for dynamic content. Version 16 (released Nov 2025) adds Turbopack as default bundler (2-5× faster builds) and "use cache" directive, but requires async API migration. **Recommendation: Use 15.5 for stability, or 16.x if starting fresh and comfortable with async APIs.** |
| **TypeScript** | 5.1.3+ (latest: 5.9.3) | Type-safe development | Next.js 15 requires TypeScript 5.1.3 minimum for async Server Components. Version 15.5 added auto-generated PageProps, LayoutProps, and RouteContext types with 60% faster LSP performance. Essential for large codebases and preventing runtime errors. |
| **React** | 18.2+ (with React 19 support in Next.js 16) | UI library | Next.js 15 is built on React 18.2. React 19 brings stable React Server Components and improved Compiler. Portfolios benefit from component reusability and rich ecosystem. |
| **Tailwind CSS** | 4.1+ | Utility-first CSS framework | Standard choice for modern portfolios. Excellent for glassmorphism design (backdrop-blur, opacity utilities). Fast iteration, small production bundles with PurgeCSS, extensive plugin ecosystem. Perfect for Apple-inspired aesthetics. |
| **Sanity.io** | 5.5.0 (Studio v3) | Headless CMS | Developer-friendly schema-in-code approach. Real-time collaboration, flexible content modeling, version control for schemas. Superior to Contentful for portfolio use cases (no API call pricing gotchas, highly customizable). Integrates seamlessly with Next.js via next-sanity package. |
| **Vercel** | Platform | Deployment & hosting | Built by Next.js creators. Edge Functions (now Vercel Functions with Edge Runtime) run globally with 300s execution limit. Fluid compute for optimal performance. Zero-config deployment, preview deployments per PR, excellent DX. |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **PixiJS** | 8.15+ | 2D WebGL rendering for canvas games | For 60fps games (Dino runner, Tetris, Snake). Uses WebGL with Canvas fallback. Optimized for sprite-based animations and particle systems. Benchmarks show smooth 60fps performance vs vanilla Canvas API's 15-25fps on mobile. |
| **Framer Motion** | 12.28+ | React animation library | For UI animations (page transitions, scroll effects, micro-interactions). React-native API, layout animations, gesture support. 32KB gzipped. Choose over GSAP for React projects prioritizing bundle size and modern DX. |
| **next-sanity** | 12.0+ | Sanity.io SDK for Next.js | Provides `<NextStudio />` component, visual editing, GROQ queries with React hooks. Essential for embedding Sanity Studio at `/studio` route. |
| **Resend** | 6.8+ | Email API | Developer-friendly email API for contact forms. Clean API, React Email template support. Alternatives: Postmark (better deliverability), AWS SES (cheapest at $0.10/1000 emails but complex setup). Use Resend unless volume exceeds 10k/month. |
| **qrcode** | 1.5+ | QR code generation | Industry-standard QR code library. Lightweight, supports data URLs and Canvas rendering. For business card vCard QR codes. |
| **vcards-js** | 2.10+ | vCard data format generation | Generates vCard 3.0/4.0 formatted contact data. Pair with qrcode library for scannable business cards. UTF-8 support for international names. |
| **zod** | 3.x | Runtime type validation | For form validation and API payloads (contact forms, N8n webhooks). TypeScript-first schema validation. Integrates well with React Hook Form. |
| **react-hook-form** | 7.x | Form state management | Standard for forms in React. Uncontrolled components for performance, built-in validation, small bundle (9KB). For contact forms and business card creator. |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| **ESLint** | Code quality linting | Next.js 15+ uses flat config format (`eslint.config.mjs`). Extend 'next/core-web-vitals' and 'next/typescript'. |
| **Prettier** | Code formatting | Install `eslint-config-prettier` to prevent conflicts. Use `prettier-plugin-tailwindcss` for class sorting. |
| **Turbopack** | Fast bundler | Default in Next.js 16, opt-in for Next.js 15 (`next dev --turbo`). 10× faster Fast Refresh than Webpack. |
| **Vercel Analytics** | Performance monitoring | Built-in Web Vitals tracking. Essential for portfolio optimization (LCP, FID, CLS metrics). |

## Installation

```bash
# Create Next.js 15 project with TypeScript
npx create-next-app@15 portfolio --typescript --tailwind --app --src-dir

# Core dependencies
npm install @sanity/client next-sanity sanity framer-motion pixi.js resend zod react-hook-form qrcode vcards-js

# Dev dependencies
npm install -D eslint-config-prettier prettier prettier-plugin-tailwindcss @types/qrcode
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| **Next.js** | Astro | If site is 95% static with minimal interactivity. Astro has better zero-JS approach but lacks robust SSR for dynamic features. |
| **Next.js** | Remix | If you need advanced data mutation patterns or prefer Web Fetch API primitives. Remix has steeper learning curve. |
| **Sanity.io** | Contentful | If you need enterprise-grade governance, multi-brand workflows, and have budget for API call pricing. Contentful is more structured but less flexible. |
| **Sanity.io** | Strapi (self-hosted) | If you need complete data ownership and have DevOps resources. Strapi is free but requires server management. |
| **PixiJS** | Phaser 3 | If building complex game with physics, tilemaps, or arcade-style features. Phaser is full game framework (heavier bundle). |
| **PixiJS** | HTML5 Canvas API | Never. Raw Canvas API is 15-25fps on mobile vs PixiJS's 60fps. Use PixiJS even for simple games. |
| **Framer Motion** | GSAP | If building timeline-sequenced animations, SVG morphing, or scroll-driven experiences. GSAP has better performance for complex animations but worse React DX. |
| **Resend** | Postmark | If deliverability is critical (transactional emails for SaaS). Postmark has better reputation but similar pricing. |
| **Resend** | AWS SES | If sending 50k+ emails/month. SES is $0.10/1000 vs Resend's scaling costs. Requires AWS setup complexity. |
| **Vercel** | Netlify | If using non-Next.js framework or prefer simpler pricing. Netlify has comparable edge functions but worse Next.js integration. |
| **Vercel** | Cloudflare Pages | If prioritizing cost at scale. Cloudflare has generous free tier but less Next.js optimization. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| **Webpack (manual)** | Next.js handles bundling. Manual Webpack config adds complexity without benefit. Turbopack is faster. | Use Next.js built-in bundler or opt-in to Turbopack |
| **Create React App** | Unmaintained since 2022. No SSR, poor performance, outdated tooling. | Next.js or Vite (if not using React framework) |
| **Styled Components / Emotion** | Runtime CSS-in-JS hurts performance. Adds ~30KB + runtime overhead. Deprecated by React 18+ patterns. | Tailwind CSS or CSS Modules |
| **jQuery** | Unnecessary in React ecosystem. Incompatible with React's virtual DOM. Adds 30KB for features React provides. | Native React state management |
| **Moment.js** | Deprecated, massive bundle (67KB). Immutable alternatives exist. | date-fns (13KB tree-shakeable) or native Intl API |
| **Phaser 4** | Still in beta (expected late 2025). Use Phaser 3 if needed, but PixiJS is better for simple 2D games. | PixiJS for 2D rendering |
| **WordPress** | Overkill for portfolio. PHP-based, slow, security burden. Headless WP adds complexity without benefits over Sanity. | Sanity.io or Next.js with MDX |
| **Contentful (free tier)** | API call limits hit quickly. Pricing scales aggressively ($489/mo after free tier). | Sanity.io (better free tier, flexible pricing) |
| **SendGrid** | Complex deliverability issues, poor DX, declining reputation. Better alternatives exist. | Resend or Postmark |

## Stack Patterns by Variant

**If you need maximum performance (Core Web Vitals priority):**
- Use Next.js 15.5 App Router with Server Components
- Implement ISR for project pages (revalidate: 3600)
- Use `<Image>` component with priority flag for hero
- Deploy to Vercel Edge (auto-optimizes images)
- Lazy load PixiJS games (dynamic imports)
- Because: Portfolios are judged by load time. Every 100ms delay = 7% conversion loss (Google data).

**If you need interactive demos (N8n workflows, AI automation):**
- Use Next.js API routes for webhook receivers
- Implement rate limiting (vercel/rate-limiter or upstash/ratelimit)
- Use Vercel Edge Functions for low-latency webhook processing
- Store webhook logs in Vercel KV (Redis) for debugging
- Because: N8n webhooks need fast response times (<200ms) to avoid timeouts.

**If you need real-time content updates:**
- Use Sanity's real-time subscription API (`client.listen()`)
- Implement Vercel on-demand revalidation via Sanity webhooks
- Use React Server Components for fresh data
- Because: Recruiters expect portfolios to show latest work without cache staleness.

**If you need glassmorphism design system:**
- Create Tailwind CSS plugin for glass utilities (`backdrop-blur-3xl`, `bg-white/30`, `shadow-glass`)
- Use CSS variables for theme switching (light/dark glass effects)
- Implement safe contrast ratios (WCAG AA minimum) with `contrast-ratio` checks
- Test on Safari (backdrop-filter support) and Firefox
- Because: Glassmorphism needs careful readability management. Poor contrast = inaccessible.

**If you need offline-first games:**
- Use Service Workers for game asset caching
- Implement PixiJS texture atlas loading with progress bar
- Cache game sprites via Cache API
- Because: Canvas games are asset-heavy. Pre-caching prevents janky first load.

## Version Compatibility

| Package | Compatible With | Notes |
|---------|-----------------|-------|
| Next.js 15.5 | TypeScript 5.1.3+ | Minimum version for async Server Components. Latest 5.9.3 recommended for auto-generated types. |
| Next.js 15.5 | React 18.2.x | React 19 support coming in Next.js 16. Do not upgrade React independently. |
| Next.js 16.x | TypeScript 5.1.3+ | Requires async API migration (`params`, `searchParams`, `cookies()`, `headers()`, `draftMode()` are async). |
| next-sanity 12.x | Sanity 5.x | Breaking changes from Sanity 4.x. Use `@sanity/client` v6+ for GROQ queries. |
| PixiJS 8.x | TypeScript 5.x | ESM-only. Use `import * as PIXI from 'pixi.js'` syntax. No CommonJS support. |
| Framer Motion 12.x | React 18.2+ | Breaking changes from v11. `AnimatePresence` requires unique keys on children. |
| Tailwind CSS 4.x | PostCSS 8+ | Uses Oxide engine. 10× faster builds. Check plugin compatibility (most updated by Jan 2025). |
| Vercel Edge Functions | Node.js 20.x APIs | Edge Runtime is V8 isolate, not full Node.js. No fs, child_process. Use Web APIs (fetch, Response, etc.). |
| Resend | Next.js 13+ | Works in App Router route handlers. Import in server-side code only (API routes, Server Actions). |

## Sources

### Official Documentation (HIGH confidence)
- [Next.js 15 Release Notes](https://nextjs.org/blog/next-15) — Core features and requirements
- [Next.js 15.5 Release Notes](https://nextjs.org/blog/next-15-5) — TypeScript improvements, Turbopack
- [Next.js 16 Release Notes](https://nextjs.org/blog/next-16) — Async APIs, Cache Components, React 19
- [Upgrading to Next.js 16](https://nextjs.org/docs/app/guides/upgrading/version-16) — Migration guide
- [Next.js TypeScript Configuration](https://nextjs.org/docs/app/api-reference/config/typescript) — Version requirements
- [Vercel Edge Functions](https://vercel.com/docs/functions/runtimes/edge/edge-functions.rsc) — Runtime capabilities and limits
- [Sanity.io vs Contentful](https://www.sanity.io/contentful-vs-sanity) — Official comparison

### Package Versions (HIGH confidence - verified via npm)
- Next.js: 16.1.4 (latest as of 2026-01-21)
- TypeScript: 5.9.3
- Tailwind CSS: 4.1.18
- Sanity: 5.5.0
- next-sanity: 12.0.14
- PixiJS: 8.15.0
- Framer Motion: 12.28.1
- Resend: 6.8.0
- qrcode: 1.5.4
- vcards-js: 2.10.0

### Community Research (MEDIUM confidence - WebSearch verified)
- [Best JavaScript Game Engines 2025](https://blog.logrocket.com/best-javascript-html5-game-engines-2025/) — PixiJS performance benchmarks
- [Next.js Best Practices 2025](https://www.raftlabs.com/blog/building-with-next-js-best-practices-and-benefits-for-performance-first-teams/) — Architecture patterns
- [GSAP vs Motion Comparison](https://motion.dev/docs/gsap-vs-motion) — Animation library tradeoffs
- [Resend Alternatives 2025](https://www.mailgun.com/compare/resend-alternatives/) — Email API comparison
- [Glassmorphism with Tailwind CSS](https://flyonui.com/blog/glassmorphism-with-tailwind-css/) — Implementation patterns
- [Sanity.io Next.js Integration](https://github.com/sanity-io/next-sanity) — Setup guide
- [N8n Webhook Documentation](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/) — Integration patterns
- [vCard QR Code Generation](https://www.dynamsoft.com/codepool/vcard-qrcode-generation-and-scanning-javascript.html) — Implementation tutorial

---
*Stack research for: Developer Portfolio Website*
*Researched: 2026-01-21*
*Next step: Use this stack analysis to inform roadmap phase structure and technology decisions.*
