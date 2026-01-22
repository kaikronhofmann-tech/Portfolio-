# Roadmap: Developer Portfolio Website

## Overview

This roadmap transforms a developer's unique blend of hardware, software, and AI skills into an interactive portfolio that recruiters can't ignore. Starting with performance-optimized foundation and glassmorphism design system, building through CMS-powered content and static portfolio pages, culminating in the interactive differentiators (pixel-art Dino game, business card creator, mini games, N8n workflow demonstrations) that prove technical versatility through playable demos. The journey prioritizes performance from day one, builds content structure before interactivity, and deploys interactive features progressively to validate value before polish.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [ ] **Phase 1: Foundation & Performance Infrastructure** - Next.js 15 setup, glassmorphism design system, Vercel deployment, performance budgets
- [ ] **Phase 2: Sanity CMS Integration** - Headless CMS setup with schemas for profile, projects, workflows
- [ ] **Phase 3: Core Portfolio Pages** - Hero section, About page, Projects showcase, Footer (static content)
- [ ] **Phase 4: Dino Game & Interactive Hero** - Pixel-art Chrome-style runner with career milestone obstacles
- [ ] **Phase 5: Playground Interactive Features** - Business Card Creator, Mini Games (Tetris/Snake), tab navigation
- [ ] **Phase 6: N8n Integration & Workflows** - Workflow showcase, Job Assistant form, contact form with Server Actions
- [ ] **Phase 7: Authentication & Production Deployment** - Password gate, domain setup, production optimization

## Phase Details

### Phase 1: Foundation & Performance Infrastructure
**Goal**: Establish performance-first Next.js foundation with Apple-inspired glassmorphism design system deployed to Vercel with continuous monitoring
**Depends on**: Nothing (first phase)
**Requirements**: DESIGN-01, DESIGN-02, DESIGN-03, DESIGN-04, DESIGN-05, DESIGN-06, DESIGN-07, DESIGN-09, DESIGN-10, DEPLOY-01, DEPLOY-02
**Success Criteria** (what must be TRUE):
  1. Developer can run Next.js 15 app locally with TypeScript and Tailwind CSS configured
  2. Glassmorphism design system renders with dark mode palette, backdrop-blur effects, and cyan accents on both mobile and desktop
  3. Every git push automatically deploys to Vercel preview URL with performance metrics visible
  4. Performance budget is enforced (LCP < 2.5s, INP < 100ms, CLS < 0.1) via automated checks
  5. Base layout structure (header, footer, navigation) displays with responsive breakpoints and smooth hover effects
**Plans**: 5 plans in 3 waves

Plans:
- [ ] 01-01-PLAN.md — Initialize Next.js 15 project with TypeScript, Tailwind CSS 4, and essential utilities
- [ ] 01-02-PLAN.md — Implement glassmorphism design system with dark mode palette and reusable components
- [ ] 01-03-PLAN.md — Connect to Vercel for automated deployments and preview URLs
- [ ] 01-04-PLAN.md — Build responsive layout structure with Header, Footer, and placeholder homepage
- [ ] 01-05-PLAN.md — Implement Lighthouse CI and Speed Insights for performance monitoring

### Phase 2: Sanity CMS Integration
**Goal**: Integrate Sanity.io headless CMS with production-ready schemas and optimized data fetching using ISR
**Depends on**: Phase 1
**Requirements**: CMS-01, CMS-02, CMS-03, CMS-04, CMS-05, CMS-06, CMS-07
**Success Criteria** (what must be TRUE):
  1. Sanity Studio is accessible at dedicated URL with schemas for profile, projects, and workflows
  2. Developer can add/edit profile data (headline, bio, email, social links, CV file) in Sanity and see changes reflected on site within 60 seconds
  3. Developer can add/edit project entries with images, tech tags, and links that appear on site ordered by custom order field
  4. Developer can add/edit N8n workflows with flowchart images and descriptions that appear ordered by creation date
  5. Images uploaded to Sanity are automatically optimized and served via Next.js Image component with correct aspect ratios
**Plans**: TBD

Plans:
- TBD

### Phase 3: Core Portfolio Pages
**Goal**: Build static portfolio pages (Hero, About, Projects, Footer) populated from Sanity CMS with polished animations
**Depends on**: Phase 2
**Requirements**: CORE-06, CORE-07, CORE-08, CORE-09, CORE-10, CORE-11, CORE-12, CORE-13, DESIGN-08
**Success Criteria** (what must be TRUE):
  1. Visitor sees hero section with headline, subheadline, and CTA button (without Dino game yet - placeholder space reserved)
  2. About section displays bio from Sanity, skills grid with 8 tech icons (Python, CSS, HTML, React, Node.js, Tailwind, AI, Vibe-coding), and CV download button
  3. Projects section displays 2 project cards (robot arm, Raspberry Pi) with glassmorphism styling, images, descriptions, tech tags, and working demo/GitHub links
  4. Footer shows social links (GitHub, LinkedIn, Email) that open in new tabs and copyright notice with stack mention
  5. All sections have scroll-triggered fade-in and slide-up animations that respect prefers-reduced-motion
**Plans**: TBD

Plans:
- TBD

### Phase 4: Dino Game & Interactive Hero
**Goal**: Create pixel-art Chrome-style Dino runner game with career milestones, 60fps performance, and mobile touch controls
**Depends on**: Phase 3
**Requirements**: CORE-01, CORE-02, CORE-03, CORE-04, CORE-05
**Success Criteria** (what must be TRUE):
  1. Visitor sees Dino game running at full viewport height in hero section at smooth 60fps on both desktop and mobile
  2. Dino jumps when visitor presses spacebar/click/tap, encounters 6 milestone obstacles (graduation cap, Python logo, robot gripper, Raspberry Pi, brain icon, briefcase) that cycle randomly
  3. Game background changes from "Learning" (0-200) to "Building" (200-500) to "Professional" (500+) based on current score
  4. When game ends, screen shows "Your Best: [score]" from localStorage and displays random fun fact about developer
  5. Mobile visitors can play with touch controls (tap to jump) that don't conflict with page scrolling
**Plans**: TBD

Plans:
- TBD

### Phase 5: Playground Interactive Features
**Goal**: Build Playground section with Business Card Creator, Mini Games (Tetris/Snake), and tab navigation system
**Depends on**: Phase 4
**Requirements**: PLAY-01, PLAY-02, PLAY-03, PLAY-04, PLAY-05, PLAY-06, PLAY-07, PLAY-08, PLAY-09, PLAY-10, PLAY-11, PLAY-12, PLAY-13, PLAY-14
**Success Criteria** (what must be TRUE):
  1. Visitor sees Playground section with tab navigation switching between Business Card Creator, N8n Job Assistant, Mini Games, and More Coming Soon
  2. In Business Card Creator, visitor can edit HTML and CSS in Monaco/Ace editor, see live preview with 3D flip animation, and automatically generated vCard QR code
  3. Visitor can click "Export as PDF" or "Export as PNG" and download business card design (within 3 seconds, no browser freeze)
  4. In Mini Games tab, visitor can select and play Tetris (arrow keys + spacebar rotation) or Snake (arrow keys control) with visible score and localStorage highscore
  5. Both games have Restart button and work on mobile with touch controls (on-screen directional buttons or swipe)
**Plans**: TBD

Plans:
- TBD

### Phase 6: N8n Integration & Workflows
**Goal**: Integrate N8n workflows showcase with interactive Job Assistant form and contact form using Server Actions
**Depends on**: Phase 5
**Requirements**: N8N-01, N8N-02, N8N-03, N8N-04, N8N-05, N8N-06, N8N-07, N8N-08, N8N-09, N8N-10, AUTH-04
**Success Criteria** (what must be TRUE):
  1. Visitor sees N8n Workflows section displaying workflow cards in grid with title, description, simplified flowchart, tech tags, and status badge
  2. Clicking workflow card opens modal showing full description, large diagram, use cases, and code snippets
  3. In Playground's N8n Job Assistant tab, visitor sees simplified flowchart and can fill form (recruiter name, company, email, position, requirements) with validation
  4. Submitting Job Assistant form triggers loading spinner, workflow flowchart animates highlighting each step, and visitor sees success/error message after N8n completes
  5. Form submissions are rate-limited to 5 requests/hour per IP with clear error message when limit exceeded
**Plans**: TBD

Plans:
- TBD

### Phase 7: Authentication & Production Deployment
**Goal**: Implement password gate, configure custom domain, and optimize production build for public launch
**Depends on**: Phase 6
**Requirements**: AUTH-01, AUTH-02, AUTH-03, DEPLOY-03, DEPLOY-04, DEPLOY-05
**Success Criteria** (what must be TRUE):
  1. First-time visitor sees password modal gate that blocks access to site content
  2. After entering correct password, visitor can browse site freely and returns on subsequent visits without seeing password gate (localStorage persistence)
  3. Portfolio is accessible at custom domain (not vercel.app subdomain) with proper DNS configuration
  4. Production build passes Lighthouse performance audit with LCP < 2.5s, FID < 100ms, CLS < 0.1
  5. Environment variables are documented in .env.example and Sanity Studio is deployed to dedicated subdomain
**Plans**: TBD

Plans:
- TBD

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 6 → 7

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & Performance Infrastructure | 0/5 | Ready to execute | - |
| 2. Sanity CMS Integration | 0/TBD | Not started | - |
| 3. Core Portfolio Pages | 0/TBD | Not started | - |
| 4. Dino Game & Interactive Hero | 0/TBD | Not started | - |
| 5. Playground Interactive Features | 0/TBD | Not started | - |
| 6. N8n Integration & Workflows | 0/TBD | Not started | - |
| 7. Authentication & Production Deployment | 0/TBD | Not started | - |
