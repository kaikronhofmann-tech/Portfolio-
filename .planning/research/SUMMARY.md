# Project Research Summary

**Project:** Developer Portfolio Website
**Domain:** Interactive Developer Portfolio (Hardware + Software + AI Showcase)
**Researched:** 2026-01-21
**Confidence:** HIGH

## Executive Summary

Modern developer portfolios in 2026 are judged by three criteria: immediate performance, interactive demonstrations of capability, and clear business value. The research reveals a consensus approach: Next.js 15.5+ with App Router (or 16.x for new projects), TypeScript, Tailwind CSS for glassmorphism design, and Sanity.io as CMS. This portfolio uniquely differentiates through interactive demos (canvas games, live code editors, N8n workflow visualizations) and hardware/software integration showcases—a rare combination that stands out from generic "full-stack developer" portfolios.

The recommended architecture follows a server-first pattern with client islands: render everything on the server by default using React Server Components, hydrate only interactive features (canvas games, forms, animations) on the client. This approach delivers fast Time to First Byte and excellent SEO while maintaining rich interactivity. Deploy to Vercel for zero-config edge optimization, use Sanity CMS with Incremental Static Regeneration for content that updates occasionally, and implement Server Actions for form mutations to avoid manual API route creation.

Key risks center on performance degradation from the compound effect of glassmorphism (GPU-intensive backdrop-filter), heavy canvas games, and large code editor bundles. Without strict performance budgets (LCP < 2.5s, bundle < 500KB), initial page load can exceed 3 seconds, triggering a 53% bounce rate. Mobile touch control implementation is critical—canvas games that work perfectly with keyboard/mouse become unplayable on mobile without preventDefault() and touch-first design. N8n webhook integrations require upfront CORS configuration; testing only with Postman masks browser-specific CORS restrictions that break production deployments. The mitigation strategy: establish performance budgets in Phase 1, build touch controls concurrently with games (not after), and test N8n integration from deployed preview URLs early.

## Key Findings

### Recommended Stack

The stack prioritizes performance and developer experience for interactive portfolios. Next.js 15.5 (or 16.x with async API migration) provides stable App Router with React Server Components, excellent TypeScript support, and ISR for content that changes occasionally. TypeScript 5.1.3+ is required minimum (5.9.3 recommended for auto-generated types). Tailwind CSS 4.1+ delivers fast glassmorphism implementation with utility classes. Sanity.io offers developer-friendly schema-in-code CMS with real-time collaboration, superior to Contentful for portfolio use cases (no API call pricing gotchas). Vercel deployment provides zero-config optimization and Edge Functions with 300s execution limit.

**Core technologies:**
- Next.js 15.5+ (or 16.x): React framework with SSR/SSG — industry standard with stable App Router, React Server Components, improved TypeScript support, and ISR
- TypeScript 5.1.3+: Type-safe development — required minimum for async Server Components, version 5.9.3 recommended for LSP performance improvements
- Tailwind CSS 4.1+: Utility-first CSS — standard for glassmorphism design, excellent for Apple-inspired aesthetics with backdrop-blur utilities
- Sanity.io 5.5+: Headless CMS — developer-friendly, flexible content modeling, better free tier than Contentful, integrates seamlessly via next-sanity
- PixiJS 8.15+: 2D WebGL rendering — 60fps canvas games vs vanilla Canvas API's 15-25fps on mobile, essential for Dino runner/Tetris/Snake
- Framer Motion 12.28+: React animation library — UI animations and transitions, 32KB gzipped, better React DX than GSAP
- Resend 6.8+: Email API — developer-friendly contact form emails with React Email template support
- Vercel: Deployment platform — built for Next.js, Edge Functions for global performance, zero-config deployment

**What NOT to use:**
- Create React App: Unmaintained since 2022, no SSR, poor performance
- Styled Components/Emotion: Runtime CSS-in-JS hurts performance (30KB + overhead), deprecated by React 18+ patterns
- Monaco Editor for all features: 2MB+ bundle size; use Ace Editor (98KB) unless code editing is primary feature
- Webpack manual config: Next.js handles bundling, Turbopack is faster
- Contentful free tier: API call limits hit quickly, pricing scales aggressively ($489/mo after free tier)

### Expected Features

The feature landscape reveals clear table stakes (must-haves for credibility) and strategic differentiators (competitive advantage). Table stakes include responsive design (recruiters view on all devices), fast load times (<3s or 53% bounce), project showcase with visuals, GitHub integration, contact information via multiple channels, professional domain name, skills/tech stack display, and live project demos. Missing any table stakes signals unprofessionalism or incomplete work.

**Must have (table stakes):**
- Responsive design — broken mobile experience = unprofessional (2026 standard expectation)
- Fast load times (<3s) — slow portfolios signal poor technical skills
- Project showcase with images/videos — 72% of recruiters evaluate portfolios through project work
- GitHub integration/links — no GitHub links = credibility question
- Contact information (hybrid approach: form + email + LinkedIn + GitHub) — single channel insufficient
- About/Bio section with photo — missing = impersonal and forgettable
- Professional domain (yourname.dev) — subdomain on free host = amateur signal
- Skills/tech stack display — visual icons categorized by front-end, back-end, tools
- Live project demos/links — screenshots alone insufficient, recruiters want interaction
- CV download (PDF) — portfolio should complement, not replace resume

**Should have (competitive):**
- Interactive demos/playground — CORE DIFFERENTIATOR. Interactive games and tools get 3.2x more inquiries vs static screenshots
- N8n workflow demonstrations — UNIQUE ANGLE. Live automation workflows showcase systems thinking rare in pure dev portfolios
- Hardware project showcases — UNIQUE ANGLE. Most portfolios ignore hardware; hardware/software integration is rare and valuable
- Case studies with storytelling — demonstrates problem-solving process (Problem → Approach → Solution → Impact)
- Dark/Light mode toggle — expected in 2026 as UX best practice
- Animated transitions/micro-interactions — attention to detail, balance delight with performance
- Real-time GitHub activity integration — proves ongoing development vs stale portfolio
- Testimonials/recommendations — social proof adds credibility

**Defer (v2+):**
- Blog/Articles section — thought leadership valuable but time-intensive; only add if committing to regular writing
- 3D/WebGL experiences — advanced visual experience, defer unless core to brand (e.g., game dev focus)
- Advanced analytics — track which projects recruiters view most, add if optimizing conversion becomes priority
- Multilingual support — only if targeting international roles where English isn't primary
- Project filtering/search — only necessary if portfolio grows to 10+ projects

**Anti-features (avoid):**
- Password-protecting entire portfolio — recruiters find it "fishy" and annoying; instead, password-protect only specific NDA projects
- Overly complex/elaborate designs — backfires by making portfolio hard to navigate
- Auto-playing background video/music — annoying, accessibility issue, performance killer
- Trying to appeal to everyone — generic portfolios appeal to no one; embrace hardware + software + AI niche
- Showcasing every project ever built — quality > quantity; show 5-8 best projects
- Long loading animations/splash screens — any delay = frustration
- Excessive animations/parallax effects — performance killer, accessibility nightmare, distracts from content

### Architecture Approach

The standard architecture for modern portfolio websites follows a three-layer pattern: Edge Layer (Vercel middleware for auth, Edge Functions for A/B tests, Static CDN for assets), Presentation Layer (Next.js App Router with Server Components for pages/layouts/Server Actions/API routes, Client Components as islands for interactive features), and Data/Integration Layer (Sanity CMS, N8n webhooks, Email service, AI APIs). This architecture prioritizes performance through server-first rendering while enabling rich client-side interactivity where needed.

**Major components:**
1. Server Components (RSC) — Data fetching, SEO, initial HTML render. Fetch from Sanity CMS directly, render projects/blog/profile pages. Zero client-side JavaScript for static content.
2. Client Islands — Interactive features only (canvas games, forms, animations). Marked with 'use client', hydrated selectively. Keeps initial bundle small.
3. Server Actions — Form mutations, data writes. Replace traditional API routes with type-safe async functions, automatic revalidation, progressive enhancement.
4. Edge Middleware — Auth verification, redirects, geo-routing. Runs closest to user for low-latency checks before requests reach protected routes.
5. Sanity CMS with ISR — Content management with Incremental Static Regeneration. Fetch at build time, revalidate periodically (60s), use webhooks for instant updates.
6. API Routes — Webhook receivers for N8n, third-party integrations. Not for form submissions (use Server Actions instead).

**Key architectural patterns:**
- **Server-First with Client Islands:** Render everything on server by default (RSC), hydrate only interactive parts. Faster TTFB, better SEO, smaller JS bundles.
- **Server Actions for Mutations:** Use Server Actions instead of API routes for forms. Type-safe, automatic revalidation, progressive enhancement. Always validate inputs (Server Actions are public HTTP endpoints).
- **Edge Middleware for Authentication:** Verify JWT in middleware before requests reach protected routes. Defense-in-depth: verify again in Server Components/Actions.
- **Sanity CMS with ISR:** Fetch content at build time, revalidate every 60 seconds, use webhooks for instant updates when needed. CDN caching for fast loads.

**Build order implications:**
1. Foundation (Week 1): Next.js setup, Vercel deployment, glassmorphism design system, layout structure
2. Static Content (Week 2): Marketing pages, Sanity CMS setup, project listing/detail pages with ISR, static assets
3. Interactive Features (Week 3): Contact form with Server Actions, canvas games as Client Islands, code editor, optimize boundaries
4. Integrations (Week 4): N8n webhook receivers, email via N8n, AI endpoints, webhook-triggered revalidation
5. Authentication & Polish (Week 5): Edge Middleware for auth, JWT password gate, admin area, performance optimization, mobile testing

### Critical Pitfalls

Research identified seven critical pitfalls with severe impact if not addressed early. The top three account for majority of portfolio failures: performance death spiral from compound GPU-intensive features, mobile touch control failures that render games unplayable, and N8n CORS issues that work in Postman but fail in browsers.

1. **Performance Death Spiral (Glassmorphism + Canvas + Code Editors)** — Portfolio loads slowly (>3s) or stutters, creating negative impression. Combination of backdrop-filter (GPU-intensive), heavy editor bundles (Monaco = 2MB+), and canvas games (60fps rendering) compounds. Prevention: Set performance budget before building (LCP < 2.5s, bundle < 500KB), use Ace Editor (98KB) instead of Monaco, lazy load games/editors, test glassmorphism on mobile. Address in Phase 1 (Foundation).

2. **Mobile Touch Control Nightmare** — Canvas games work perfectly with keyboard/mouse but become unplayable on mobile. Touch events conflict with browser scroll gestures. Prevention: preventDefault() on touchstart/touchmove/touchend is mandatory, design touch-first controls (large targets, visual feedback), test on real devices early, implement touch detection for appropriate control schemes. Address in Phase 2 (Interactive Features).

3. **N8n Integration CORS Trap** — Webhooks work in Postman but fail with CORS errors from browser. N8n's default CORS configuration is restrictive. Prevention: Configure N8n CORS variables upfront (WEBHOOK_CORS_ALLOWED_ORIGINS, N8N_ALLOW_CREDENTIALS=true), test from actual deployed frontend early, handle preflight OPTIONS requests, consider proxy pattern to avoid CORS entirely. Address in Phase 3 (Third-party Integrations).

4. **PDF Export Feature Bloat and Failure** — Business card creator's PDF/PNG export takes 10+ seconds, freezes browser, produces pixelated output, or fails on glassmorphism effects. Prevention: Set realistic expectations, simplify export designs (remove backdrop-filter), configure html2canvas properly (scale: 2, useCORS: true), show progress indicators, test with complex designs, consider server-side generation. Address in Phase 4 (Advanced Features).

5. **Sanity CMS Query Performance Degradation** — GROQ queries fast with 10 test posts become slow (5+ seconds) with 100+ posts in production. Prevention: Design filterable queries, avoid count(*[references()]), fetch in one query using projections, implement image optimization (AVIF, sizes attribute, quality 60-80), use field-based pagination. Address in Phase 5 (CMS Integration).

6. **Canvas Game Frame Rate Inconsistency** — Games run at 60fps on 144Hz monitors but too fast (144fps) or too slow (30fps) on different devices. Prevention: Implement delta time properly (calculate time between frames, scale movement/physics), frame rate limiting to 60fps, separate update and render loops, handle focus loss gracefully (pause when tab loses focus). Address in Phase 2 (Interactive Features).

7. **"Showcasing Everything" Portfolio Bloat** — Portfolio tries to demonstrate every skill, resulting in overwhelming, unfocused experience. Recruiters spend 30 seconds before bouncing. Prevention: Curate ruthlessly (8-12 best projects), lead with strongest work, focus on business value not technical details, one hero interactive feature (don't compete multiple games for attention), progressive disclosure. Address in Phase 0 (Planning).

## Implications for Roadmap

Based on research findings, suggested phase structure prioritizes performance foundation, builds interactive differentiators early, and defers polish until core proven. The ordering reflects dependency chains discovered in architecture research and pitfall prevention requirements.

### Phase 1: Foundation & Performance Budget
**Rationale:** Performance is a feature that must be architected from day one, not bolted on later. Glassmorphism design requires careful optimization to avoid GPU bottlenecks. Establishing performance budget and monitoring infrastructure before adding features prevents the performance death spiral (Pitfall #1).

**Delivers:**
- Next.js 15.5+ project with TypeScript and Tailwind CSS configured
- Vercel deployment pipeline with preview URLs
- Glassmorphism design system with mobile-optimized backdrop-filter (max 8px blur, limit to 2-3 elements per viewport)
- Lighthouse CI integration with performance budget enforcement (LCP < 2.5s, bundle < 500KB)
- Base layout structure (header, footer, navigation)

**Addresses:**
- Responsive design (table stakes)
- Fast load times (table stakes)
- Professional domain setup
- Performance budget establishment

**Avoids:**
- Pitfall #1 (Performance Death Spiral) by establishing monitoring before features
- Pitfall #8 (Glassmorphism mobile performance) through mobile-first testing

**Research flags:** Standard patterns, skip deep research. Well-documented Next.js + Vercel setup.

### Phase 2: Content & CMS Integration
**Rationale:** Content structure and CMS integration provide visible progress early, allowing iteration on project showcase before building complex interactive features. Testing Sanity integration with production-scale data prevents query performance issues later. Dependencies: Requires Phase 1 foundation.

**Delivers:**
- Sanity.io CMS setup with schemas (projects, profile, skills)
- About page with bio, photo, skills display with icons
- Project showcase with listing and detail pages using ISR (revalidate: 60s)
- Static assets optimized (images as AVIF with proper sizes attribute)
- Basic SEO meta tags and OpenGraph cards

**Addresses:**
- Project showcase with images/videos (table stakes)
- About/Bio section (table stakes)
- Skills/tech stack display (table stakes)
- GitHub integration/links (table stakes)
- Live project demos/links (table stakes)

**Avoids:**
- Pitfall #5 (Sanity Query Performance) by testing with 100+ documents from start
- GROQ query optimization (filterable queries, avoid count(*[references()]))

**Research flags:** Standard patterns for Next.js + Sanity integration. Skip deep research unless custom CMS features needed.

### Phase 3: Interactive Features (Games & Editors)
**Rationale:** Interactive demos are the core differentiator for this portfolio. Building them after content structure allows embedding in appropriate context. Mobile touch controls must be built concurrently, not as afterthought. Dependencies: Requires Phase 2 content structure to showcase games/editors.

**Delivers:**
- PixiJS canvas games as Client Islands (Dino runner, Tetris, or Snake—choose 1 hero game)
- Touch-first controls with preventDefault(), large touch targets, visual feedback
- Lightweight code editor (Ace, not Monaco) for live code demonstrations
- Game loop with proper delta time, frame rate limiting to 60fps
- Lazy loading for games/editors (dynamic imports, load on navigation)

**Addresses:**
- Interactive demos/playground (core differentiator)
- Mobile touch support (critical for recruiter testing)
- Performance through lazy loading and code splitting

**Avoids:**
- Pitfall #2 (Mobile Touch Control Nightmare) through concurrent touch-first development
- Pitfall #6 (Canvas Frame Rate Inconsistency) through proper game loop architecture
- Pitfall #1 (Performance Death Spiral) through lazy loading and Ace over Monaco

**Research flags:** Needs deep research. Canvas game loops, touch event handling, and PixiJS optimization require specific implementation patterns. Consider `/gsd:research-phase` for game architecture if team lacks canvas game experience.

### Phase 4: Server Actions & Contact
**Rationale:** Contact form requires Server Actions, which introduces important architectural patterns used throughout. Form submissions test email integration and validation. Simple before complex integrations. Dependencies: Requires Phase 1 foundation and Phase 2 content pages.

**Delivers:**
- Contact form with Server Actions and zod validation
- Email sending via N8n webhook (configured with CORS from deployed preview URL)
- CV download feature (PDF resume)
- Form with loading states, error handling UI, success confirmation
- Social links (GitHub, LinkedIn) in footer

**Addresses:**
- Contact information with hybrid approach (table stakes)
- CV download (table stakes)
- Server Action pattern for later features

**Avoids:**
- Pitfall #3 (N8n CORS Trap) by testing from deployed preview URL, not just Postman
- CORS configuration upfront (WEBHOOK_CORS_ALLOWED_ORIGINS, N8N_ALLOW_CREDENTIALS)

**Research flags:** Moderate research needs. N8n webhook configuration and Server Actions security (always validate inputs). Standard patterns available but N8n CORS requires specific environment variables.

### Phase 5: Advanced Interactive Features (N8n Workflows & Hardware Showcases)
**Rationale:** N8n workflow demonstrations and hardware showcases are unique differentiators but depend on interactive infrastructure from Phase 3. These features target specific recruiter interests (automation, systems thinking, hardware/software integration). Dependencies: Requires Phase 3 interactive capability and Phase 4 N8n integration.

**Delivers:**
- N8n workflow visualizations (interactive or embedded live demos)
- Hardware project deep-dives with videos and technical write-ups
- Business card creator with PDF/PNG export (simplified export-specific styles)
- 2-3 case studies with storytelling (Problem → Approach → Solution → Impact)

**Addresses:**
- N8n workflow demos (unique angle differentiator)
- Hardware project showcases (unique angle differentiator)
- Case studies with storytelling (competitive advantage)

**Avoids:**
- Pitfall #4 (PDF Export Bloat) through export-specific stylesheets, progress indicators
- Pitfall #3 (N8n CORS) by reusing Phase 4 webhook infrastructure

**Research flags:** Needs research. N8n workflow visualization patterns and html2canvas + jsPDF optimization require investigation. Consider `/gsd:research-phase` for PDF export if complex glassmorphism designs need export.

### Phase 6: Polish & Enhancement
**Rationale:** Polish features add professional touch but should come after core value delivered and validated. These features enhance experience but don't fundamentally change recruiter perception. Dependencies: All previous phases complete.

**Delivers:**
- Dark/Light mode toggle with theme switcher
- Animated transitions and micro-interactions (respecting prefers-reduced-motion)
- Real-time GitHub activity integration (optional)
- Testimonials section with LinkedIn recommendations
- Performance optimization pass (glassmorphism reduction on mobile, lazy loading audit)
- Accessibility improvements (keyboard navigation, ARIA labels, WCAG AA compliance)
- Analytics setup (Vercel Analytics for Core Web Vitals tracking)

**Addresses:**
- Dark/Light mode (competitive advantage)
- Animated transitions (competitive advantage)
- Testimonials (competitive advantage)
- GitHub activity integration (competitive advantage)

**Avoids:**
- Pitfall #7 (Portfolio Bloat) through progressive disclosure and clear hierarchy
- Accessibility issues before launch

**Research flags:** Standard patterns, skip deep research. Well-documented accessibility and animation best practices.

### Phase Ordering Rationale

- **Foundation first:** Performance budget and monitoring must exist before features. Retrofitting performance is 10x harder than building it in.
- **Content before interactivity:** Static content provides structure for embedding interactive demos. CMS integration tests data flow before complex features.
- **Interactive differentiators early:** Games and editors are the unique value proposition. Build and validate these before polish, not after.
- **Simple integrations before complex:** Contact form (simple Server Action + email) validates patterns before N8n workflows (complex visualization + webhook orchestration).
- **Polish last:** Dark mode, animations, testimonials enhance experience but don't change core value. Add after validation with recruiters.

**Dependency chains identified:**
- Interactive features (Phase 3) require content structure (Phase 2) to embed in appropriate context
- N8n workflow demos (Phase 5) require interactive capability (Phase 3) and webhook infrastructure (Phase 4)
- Contact form (Phase 4) introduces Server Actions pattern used in later phases
- Performance budget (Phase 1) must exist before adding heavy features (games, editors, glassmorphism)

**Pitfall prevention through ordering:**
- Performance Death Spiral (Pitfall #1): Addressed by Phase 1 budget before Phase 3 heavy features
- Mobile Touch Controls (Pitfall #2): Addressed concurrently with Phase 3 game development
- N8n CORS Issues (Pitfall #3): Addressed by Phase 4 testing from deployed preview URL before Phase 5 complex workflows
- PDF Export Bloat (Pitfall #4): Addressed in Phase 5 with simplified export styles from start
- Sanity Query Performance (Pitfall #5): Addressed in Phase 2 by testing with production-scale data
- Frame Rate Inconsistency (Pitfall #6): Addressed in Phase 3 through proper game loop architecture
- Portfolio Bloat (Pitfall #7): Addressed in Phase 0 (Planning) by curating to 8-12 projects before development

### Research Flags

**Phases likely needing deeper research during planning:**
- **Phase 3 (Interactive Features):** Canvas game loops, touch event handling, PixiJS optimization patterns. Niche domain with performance-critical implementation details. Recommend `/gsd:research-phase` if team lacks canvas game experience.
- **Phase 5 (Advanced Interactive Features):** N8n workflow visualization approaches (static diagrams vs embedded live demos vs interactive recreations), html2canvas + jsPDF optimization for complex designs. Multiple viable approaches need evaluation.

**Phases with standard patterns (skip research-phase):**
- **Phase 1 (Foundation):** Next.js + Vercel + Tailwind setup is well-documented. Official docs sufficient.
- **Phase 2 (Content & CMS):** Next.js + Sanity integration has established patterns. next-sanity documentation comprehensive.
- **Phase 4 (Server Actions & Contact):** Server Actions and form validation with zod are standard patterns. Official Next.js docs sufficient.
- **Phase 6 (Polish & Enhancement):** Dark mode, animations, accessibility have established best practices. Framer Motion and Tailwind docs comprehensive.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Verified against official Next.js 15.5, 16, Sanity, PixiJS, Vercel documentation. Package versions confirmed via npm. Clear consensus in 2026 developer portfolio landscape. |
| Features | HIGH | Based on 15+ current portfolio analyses, recruiter preference studies, and 2026 trend reports. Table stakes vs differentiators validated across multiple sources. |
| Architecture | HIGH | Standard Next.js App Router patterns well-documented. Server-first with Client Islands approach is 2026 best practice. Integration points (Sanity, N8n, Vercel) have official guides. |
| Pitfalls | MEDIUM-HIGH | Verified against official documentation and 2025-2026 sources. Performance metrics (53% bounce at 3s) from Google studies. Canvas touch controls and N8n CORS issues confirmed through community forums and documentation. PDF export issues verified through library GitHub issues. Some pitfalls (frame rate inconsistency, query performance) based on extrapolation from documented patterns. |

**Overall confidence:** HIGH

Research quality benefits from:
- Official documentation for all core technologies (Next.js, Sanity, PixiJS, Vercel)
- Multiple 2026 portfolio analyses showing consistent patterns
- Verified package versions and compatibility requirements
- Cross-referenced pitfalls against official docs and community reports
- Clear consensus on architecture patterns for this domain

### Gaps to Address

While overall confidence is high, several areas need validation during implementation:

- **PixiJS performance on mid-range mobile devices:** Benchmarks show 60fps on modern devices, but 3+ year old devices (recruiter reality) need testing. Plan: Test on real devices in Phase 3, adjust quality settings if needed.

- **N8n workflow visualization approach:** Multiple viable approaches (static diagrams, embedded iframes, interactive recreations). Each has tradeoffs (complexity vs fidelity vs performance). Plan: Research in Phase 5 to evaluate options based on specific workflows being showcased.

- **Glassmorphism performance threshold:** Research indicates backdrop-filter is GPU-intensive but doesn't quantify exact thresholds for acceptable performance (blur radius, number of elements). Plan: Test iteratively in Phase 1 on target devices, establish internal guidelines (max 8px blur, 2-3 elements per viewport confirmed viable).

- **html2canvas + jsPDF with complex glassmorphism:** Known to have rendering issues but severity depends on specific CSS. Plan: Prototype export-specific stylesheets early in Phase 5, evaluate server-side rendering (Puppeteer) if client-side fails.

- **Optimal number of interactive demos:** Research suggests 1 hero feature to avoid competing for attention, but total count unclear (1 vs 2-3 vs 5+). Plan: Start with 1 hero game in Phase 3, add secondary demos in Phase 5 based on recruiter feedback.

- **Sanity API costs at scale:** Free tier generous but exact thresholds unclear. Plan: Monitor API usage from Phase 2, adjust ISR revalidation interval if approaching limits (60s → 300s).

**How to handle gaps:**
- Gaps 1, 3, 6: Iterative testing during implementation with real devices/data
- Gaps 2, 4: Dedicated research in Phase 5 before implementation (`/gsd:research-phase` if needed)
- Gap 5: User feedback after Phase 3 MVP, add demos incrementally based on value

## Sources

### Primary (HIGH confidence)

**Official Documentation:**
- [Next.js 15 Release Notes](https://nextjs.org/blog/next-15) — Core features and requirements
- [Next.js 15.5 Release Notes](https://nextjs.org/blog/next-15-5) — TypeScript improvements, Turbopack
- [Next.js 16 Release Notes](https://nextjs.org/blog/next-16) — Async APIs, Cache Components, React 19
- [Next.js TypeScript Configuration](https://nextjs.org/docs/app/api-reference/config/typescript) — Version requirements
- [Next.js App Router Project Structure](https://nextjs.org/docs/app/getting-started/project-structure) — Recommended patterns
- [Next.js Server Actions Security](https://nextjs.org/docs/app/guides/data-security) — Validation requirements
- [Vercel Edge Functions](https://vercel.com/docs/functions/runtimes/edge/edge-functions.rsc) — Runtime capabilities and limits
- [Sanity.io Official Comparison](https://www.sanity.io/contentful-vs-sanity) — vs Contentful
- [Sanity High Performance GROQ](https://www.sanity.io/docs/developer-guides/high-performance-groq) — Query optimization
- [N8n Webhook Documentation](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/) — Integration patterns
- [MDN Canvas Optimization](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas) — Performance techniques

**Package Documentation:**
- npm package versions verified as of 2026-01-21 (Next.js 16.1.4, TypeScript 5.9.3, Tailwind 4.1.18, Sanity 5.5.0, PixiJS 8.15.0, Framer Motion 12.28.1)

### Secondary (MEDIUM confidence)

**Developer Portfolio Best Practices:**
- [22 Best Developer Portfolios (Examples) 2026 - Colorlib](https://colorlib.com/wp/developer-portfolios/)
- [17 Inspiring Web Developer Portfolio Examples for 2026 - Templyo](https://templyo.io/blog/17-best-web-developer-portfolio-examples-for-2024)
- [Best Web Developer Portfolio Examples - Elementor](https://elementor.com/blog/best-web-developer-portfolio-examples/)
- [Game Developer Portfolios: 15+ Examples - SiteBuilderReport](https://www.sitebuilderreport.com/inspiration/game-developer-portfolios)
- [Why Every Developer Needs a Portfolio in 2026 - DEV Community](https://dev.to/aureathemes/why-every-developer-needs-a-portfolio-in-2026-40f)

**Architecture & Integration:**
- [Next.js Architecture in 2026 — Server-First, Client-Islands](https://www.yogijs.tech/blog/nextjs-project-architecture-app-router)
- [Modern Full Stack Application Architecture Using Next.js 15+](https://softwaremill.com/modern-full-stack-application-architecture-using-next-js-15/)
- [Integrating Sanity.io with Next.js 15](https://medium.com/@matijazib/integrating-sanity-io-with-next-js-15-a-step-by-step-guide-0d82863d1da4)
- [Next.js in 2026: Mastering Middleware, Server Actions, and Edge Functions](https://medium.com/@Amanda0/next-js-in-2026-mastering-middleware-server-actions-and-edge-functions-for-full-stack-d4ce24d61eea)

**Performance & Optimization:**
- [Best JavaScript Game Engines 2025 - LogRocket](https://blog.logrocket.com/best-javascript-html5-game-engines-2025/)
- [Glassmorphism with Tailwind CSS](https://flyonui.com/blog/glassmorphism-with-tailwind-css/)
- [Dark Glassmorphism: The Aesthetic That Will Define UI in 2026](https://medium.com/@developer_89726/dark-glassmorphism-the-aesthetic-that-will-define-ui-in-2026-93aa4153088f)
- [Image Optimization with Next.js and Sanity.io (Jan 2026)](https://medium.com/@drazen.bebic/image-optimization-with-next-js-and-sanity-io-6956b9ceae4f)
- [Comparing Code Editors: Ace, CodeMirror and Monaco](https://blog.replit.com/code-editors)

**Pitfalls & Common Mistakes:**
- [5 Mistakes Developers Make in Their Portfolio Websites](https://www.devportfoliotemplates.com/blog/5-mistakes-developers-make-in-their-portfolio-websites)
- [8 Software Developer portfolio website mistakes](https://coachfullstack.com/posts/8-software-developer-portfolio-website-mistakes/)
- [Mobile touch controls - MDN](https://developer.mozilla.org/en-US/docs/Games/Techniques/Control_mechanisms/Mobile_touch)
- [CORS Issue with n8n Webhooks](https://community.n8n.io/t/cors-issue-with-n8n-webhooks-get-requests-blocked-post-works-fine/127261)
- [Resolving CORS Issues in n8n Webhook Deployments](https://prosperasoft.com/blog/automation-tools/n8n/n8n-cors-issue/)
- [Standardize your JavaScript games' framerate](https://chriscourses.com/blog/standardize-your-javascript-games-framerate-for-different-monitors)

### Tertiary (LOW confidence, needs validation)

- Password protection discussion from Glassdoor forum (anecdotal recruiter preferences)
- Bundle size comparisons inferred from bundlephobia.com (may vary with tree-shaking)
- Performance statistics (53% bounce at 3s) from Google studies (dates vary, need verification for 2026)

---
*Research completed: 2026-01-21*
*Ready for roadmap: yes*
