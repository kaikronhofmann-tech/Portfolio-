# Developer Portfolio Website

## What This Is

A personal developer portfolio website that showcases a unique blend of hardware, software, and AI automation skills through interactive, playful elements. Built with Next.js 15 and Sanity CMS, featuring a pixel-art Dino game with milestone obstacles, live N8n workflow demonstrations, interactive playground tools (business card creator, mini games), and project showcases of real hardware builds (coffee-making robot arm, Raspberry Pi smart room monitor). Designed with a clean Apple-inspired aesthetic using glassmorphism and dark mode, targeting recruiters and potential employers to demonstrate creative problem-solving abilities and technical versatility.

## Core Value

Demonstrate unique technical versatility through interactive experiences that recruiters can't ignore—showing not just projects, but living proof of hardware/software/AI integration skills through playable, engaging demos.

## Requirements

### Validated

(None yet — ship to validate)

### Active

**MVP Phase (Core Portfolio):**
- [ ] Password-protected access with localStorage persistence
- [ ] Hero section with pixel-art Dino game (Chrome-style runner with career milestone obstacles)
- [ ] About section with bio, skills grid, and CV download from Sanity
- [ ] Projects showcase with glassmorphism cards (2 initial projects: robot arm, Raspberry Pi)
- [ ] Footer with social links (GitHub, LinkedIn, Email)
- [ ] Sanity CMS integration for all content (profile, projects)
- [ ] Apple-inspired design system (glassmorphism, dark mode, cyan accents)
- [ ] Responsive design (mobile + desktop)
- [ ] Smooth Framer Motion animations

**Interactive Features Phase:**
- [ ] N8n Workflows showcase section with simplified flowcharts
- [ ] Playground section with tab navigation
- [ ] Business Card Creator (live HTML/CSS editor, vCard QR code, PDF/PNG export)
- [ ] N8n Job Assistant (live workflow with AI-generated application emails)
- [ ] Mini games (Tetris + Snake with localStorage highscores)
- [ ] Workflow modal with detailed diagrams and descriptions

**Deployment Phase:**
- [ ] Vercel deployment configuration
- [ ] Domain setup and DNS configuration
- [ ] Environment variables configuration
- [ ] Production optimizations

### Out of Scope

- Real-time chat or messaging system — Portfolio is showcase, not communication platform
- User accounts or multi-user system — Single owner (me), visitors are viewers only
- Analytics dashboard — Use external analytics tools (Vercel Analytics) instead
- Blog or CMS-editable long-form content — Focus on projects and workflows, not blog posts
- Mobile app version — Web-first, responsive design sufficient
- Video streaming of project demos — Static images/GIFs sufficient for initial version
- Complex 3D animations — Keep performant; glassmorphism and 2D canvas games only
- Social media integration beyond links — No embedded feeds or real-time social content

## Context

**Developer Background:**
- Hardware projects: Coffee-making robot arm (Python, OpenCV, servo motors), Raspberry Pi environmental monitor (sensors, GPIO, custom enclosure)
- Software skills: Python, React, Next.js, TypeScript, Tailwind CSS, Node.js
- AI/Automation: N8n workflows, OpenAI integration, workflow automation
- Self-taught "vibe-coder" with creative problem-solving approach

**Target Audience:**
- Primary: Recruiters and hiring managers in tech companies
- Secondary: Potential collaborators, tech enthusiasts, networking contacts
- Expectation: Professional but authentic presentation, clear demonstration of skills

**Existing Assets:**
- N8n instance running in Docker (ready for webhook integration)
- Project descriptions and technical details for 2 hardware projects
- No real photos/videos yet (will use placeholders initially via Sanity)

**User Research:**
- Recruiters value interactive demos over static portfolios
- Hardware + software combination is differentiating factor
- Playful elements (games) make portfolio memorable while maintaining professionalism

## Constraints

- **Tech Stack**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Sanity.io, Framer Motion — chosen for modern DX, type safety, and CMS flexibility
- **Design System**: Apple-inspired glassmorphism with dark mode, cyan (#00d9ff) primary color, rounded corners (rounded-2xl) — non-negotiable aesthetic direction
- **Timeline**: MVP-first approach (core portfolio before interactive features) — need basic version quickly for job applications
- **Performance**: Client-side games (Dino, Tetris, Snake) must run at 60fps — no janky animations
- **Security**: Simple password gate sufficient (client-side localStorage check) — not handling sensitive user data
- **Hosting**: Vercel deployment — automatic CI/CD, edge functions for API routes
- **Content Strategy**: Placeholder content initially, real assets added later via Sanity — decouple development from content creation
- **N8n Integration**: Webhook-based, rate-limited (5 requests/hour per IP) — prevent abuse of AI-powered email generation
- **Accessibility**: Keyboard navigation for games, proper ARIA labels — but not WCAG AAA (games are visual)

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| MVP-first phased approach | Need basic portfolio quickly for job applications; interactive features can follow | — Pending |
| N8n hosted separately (Docker) vs embedded | N8n already running in Docker; webhook integration simpler than embedding | — Pending |
| Placeholder content initially | Decouple development from asset creation; real content added via Sanity later | — Pending |
| Client-side password gate | Adequate security for portfolio showcase; no sensitive data stored | — Pending |
| Vercel deployment (not self-hosted) | Automatic deployments, edge functions, zero config; worth cost vs VPS complexity | — Pending |
| Sanity CMS for all content | Future-proof content management; no code changes needed to update projects/bio | — Pending |
| Canvas-based games (not game engines) | Lightweight, full control, no external dependencies; acceptable for simple 2D games | — Pending |
| Use frontend-design skill | Ensure distinctive, polished design that avoids generic AI aesthetics | — Pending |

---
*Last updated: 2026-01-21 after initialization*
