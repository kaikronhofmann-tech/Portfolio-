# Requirements: Developer Portfolio Website

**Defined:** 2026-01-21
**Core Value:** Demonstrate unique technical versatility through interactive experiences that recruiters can't ignore—showing not just projects, but living proof of hardware/software/AI integration skills through playable, engaging demos.

## v1 Requirements

### Authentication

- [ ] **AUTH-01**: User can access site after entering password in modal gate
- [ ] **AUTH-02**: Password check stores authentication state in localStorage
- [ ] **AUTH-03**: Authenticated users bypass password gate on subsequent visits
- [ ] **AUTH-04**: Contact form and N8n Job Assistant have rate limiting (5 requests/hour per IP)

### Core Portfolio Content

- [ ] **CORE-01**: Hero section displays pixel-art Dino game (full viewport height, 60fps)
- [ ] **CORE-02**: Dino game has 6 milestone obstacles (graduation cap, Python logo, robot gripper, Raspberry Pi, brain icon, briefcase)
- [ ] **CORE-03**: Dino game background changes based on score (0-200: Learning, 200-500: Building, 500+: Professional)
- [ ] **CORE-04**: Dino game stores highscore in localStorage and displays "Your Best: [score]"
- [ ] **CORE-05**: Dino game shows random fun fact about developer on game over
- [ ] **CORE-06**: Hero section displays headline, subheadline, and CTA button below game
- [ ] **CORE-07**: About section displays bio fetched from Sanity CMS
- [ ] **CORE-08**: About section displays skills grid with tech icons (Python, CSS, HTML, React, Node.js, Tailwind, AI, Vibe-coding)
- [ ] **CORE-09**: About section provides CV download button (PDF from Sanity)
- [ ] **CORE-10**: Projects section displays 2 project cards in grid layout (robot arm, Raspberry Pi monitor)
- [ ] **CORE-11**: Project cards show image/video, title, description, tech tags, and demo/GitHub links
- [ ] **CORE-12**: Footer displays social links (GitHub, LinkedIn, Email) that open in new tabs
- [ ] **CORE-13**: Footer displays copyright notice with build stack mention

### Content Management

- [ ] **CMS-01**: Sanity project is created with profile schema (headline, bio, email, github, linkedin, cvFile)
- [ ] **CMS-02**: Sanity project schema includes project type (title, slug, descriptions, techStack, category, media, demoUrl, githubUrl, featured, order)
- [ ] **CMS-03**: Sanity project schema includes workflow type (title, slug, descriptions, flowDiagram, techStack, status, featured, createdAt)
- [ ] **CMS-04**: Website fetches profile data from Sanity via GROQ query
- [ ] **CMS-05**: Website fetches projects from Sanity ordered by `order` field
- [ ] **CMS-06**: Website fetches workflows from Sanity ordered by `createdAt` descending
- [ ] **CMS-07**: Sanity images are optimized via next/image integration

### Interactive Playground

- [ ] **PLAY-01**: Playground section has tab navigation (Business Card Creator, N8n Job Assistant, Mini Games, More Coming Soon)
- [ ] **PLAY-02**: Business Card Creator has split-screen layout (code editors left, live preview right)
- [ ] **PLAY-03**: Business Card Creator has Monaco editor with HTML and CSS tabs
- [ ] **PLAY-04**: Business Card Creator live preview shows 3D card with flip animation on hover
- [ ] **PLAY-05**: Business Card Creator generates vCard QR code automatically from contact info
- [ ] **PLAY-06**: Business Card Creator has "Export as PDF" button using html2canvas + jsPDF
- [ ] **PLAY-07**: Business Card Creator has "Export as PNG" button using html2canvas
- [ ] **PLAY-08**: Mini Games tab has game selector (Tetris, Snake)
- [ ] **PLAY-09**: Tetris game has classic mechanics (arrow keys + spacebar rotation)
- [ ] **PLAY-10**: Tetris game displays score counter and highscore from localStorage
- [ ] **PLAY-11**: Snake game has classic mechanics (arrow keys control)
- [ ] **PLAY-12**: Snake game displays score counter and highscore from localStorage
- [ ] **PLAY-13**: Both games have Restart button and mobile-friendly touch controls
- [ ] **PLAY-14**: "More Coming Soon" tab displays placeholder text and suggestion box

### N8n Integration

- [ ] **N8N-01**: N8n Workflows section displays workflow cards in grid layout
- [ ] **N8N-02**: Workflow cards show title, description, simplified flowchart, tech tags, and status badge
- [ ] **N8N-03**: Clicking workflow card opens modal with full description, large diagram, use cases, and code snippets
- [ ] **N8N-04**: N8n Job Assistant tab displays form with fields (recruiter name, company, email, position, requirements)
- [ ] **N8N-05**: Job Assistant form has input validation (required fields, email format)
- [ ] **N8N-06**: Job Assistant submits form to Next.js API route that forwards to N8n webhook
- [ ] **N8N-07**: Job Assistant displays loading state with animated spinner during email generation
- [ ] **N8N-08**: Job Assistant shows success/error message after N8n workflow completes
- [ ] **N8N-09**: Above Job Assistant form, simplified flowchart shows workflow steps with icons
- [ ] **N8N-10**: Workflow flowchart animates when form is submitted (highlights each step)

### Design System

- [ ] **DESIGN-01**: Site uses dark mode color palette (background: #0a0a0a, surface: rgba(20,20,20,0.6), primary: #00d9ff)
- [ ] **DESIGN-02**: All cards use glassmorphism effect (backdrop-filter blur, rounded-2xl corners, subtle borders)
- [ ] **DESIGN-03**: All cards have soft shadows (0 8px 32px rgba(0,0,0,0.3))
- [ ] **DESIGN-04**: Site uses Inter or SF Pro Display-style font for headings
- [ ] **DESIGN-05**: Site uses readable sans-serif with 1.7 line-height for body text
- [ ] **DESIGN-06**: Site is fully responsive (mobile and desktop layouts)
- [ ] **DESIGN-07**: Interactive elements have hover effects (scale 1.02, color transition, shadow increase)
- [ ] **DESIGN-08**: Sections have scroll-triggered fade-in + slide-up animations (Framer Motion)
- [ ] **DESIGN-09**: All animations use smooth easing (0.3-0.6s duration)
- [ ] **DESIGN-10**: Site meets performance budget (LCP < 2.5s, FID < 100ms, CLS < 0.1)

### Deployment

- [ ] **DEPLOY-01**: Project is configured for Vercel deployment
- [ ] **DEPLOY-02**: Environment variables are documented (.env.example file)
- [ ] **DEPLOY-03**: Sanity Studio is deployed to sanity.studio subdomain
- [ ] **DEPLOY-04**: Custom domain is configured with DNS records
- [ ] **DEPLOY-05**: Production build is optimized (tree-shaking, code splitting, image optimization)

## v2 Requirements

### Enhanced Interactivity

- **INTERACT-01**: Additional mini games (Pong, Space Invaders)
- **INTERACT-02**: Live CSS editor with theme customization
- **INTERACT-03**: 3D portfolio visualization using Three.js

### Content Enhancements

- **CONTENT-01**: Blog section for technical articles
- **CONTENT-02**: Case studies with detailed project breakdowns
- **CONTENT-03**: Testimonials section with recommendations
- **CONTENT-04**: GitHub activity feed integration

### Advanced N8n Features

- **N8N-ADV-01**: Additional workflow demos (Tech News Digest, GitHub Monitor)
- **N8N-ADV-02**: Workflow analytics dashboard
- **N8N-ADV-03**: Interactive workflow builder preview

### Accessibility & SEO

- **A11Y-01**: WCAG 2.1 AA compliance
- **A11Y-02**: Keyboard navigation for all interactive elements
- **A11Y-03**: Screen reader optimization
- **SEO-01**: Open Graph meta tags for social sharing
- **SEO-02**: JSON-LD structured data
- **SEO-03**: Sitemap and robots.txt

## Out of Scope

| Feature | Reason |
|---------|--------|
| Real-time chat or messaging | Portfolio is showcase, not communication platform; contact form sufficient |
| User accounts or multi-user system | Single owner (me), visitors are viewers only; no need for user management |
| Analytics dashboard | Use external tools (Vercel Analytics, Plausible); building custom dashboard is overkill |
| Blog or long-form content | Focus on projects and workflows; Medium or Dev.to better for blogging |
| Mobile app version | Web-first with responsive design sufficient; native app unnecessary |
| Video streaming of project demos | Static images/GIFs sufficient initially; YouTube embeds if needed later |
| Complex 3D animations | Performance-critical; glassmorphism + canvas games already GPU-intensive |
| Social media feeds integration | External links sufficient; real-time feeds add complexity without value |
| Multi-language support | English-only initially; recruiters are primarily English-speaking |
| E-commerce or payment integration | Not monetizing portfolio; free showcase only |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| AUTH-01 | Phase 7 | Pending |
| AUTH-02 | Phase 7 | Pending |
| AUTH-03 | Phase 7 | Pending |
| AUTH-04 | Phase 6 | Pending |
| CORE-01 | Phase 4 | Pending |
| CORE-02 | Phase 4 | Pending |
| CORE-03 | Phase 4 | Pending |
| CORE-04 | Phase 4 | Pending |
| CORE-05 | Phase 4 | Pending |
| CORE-06 | Phase 3 | Pending |
| CORE-07 | Phase 3 | Pending |
| CORE-08 | Phase 3 | Pending |
| CORE-09 | Phase 3 | Pending |
| CORE-10 | Phase 3 | Pending |
| CORE-11 | Phase 3 | Pending |
| CORE-12 | Phase 3 | Pending |
| CORE-13 | Phase 3 | Pending |
| CMS-01 | Phase 2 | Pending |
| CMS-02 | Phase 2 | Pending |
| CMS-03 | Phase 2 | Pending |
| CMS-04 | Phase 2 | Pending |
| CMS-05 | Phase 2 | Pending |
| CMS-06 | Phase 2 | Pending |
| CMS-07 | Phase 2 | Pending |
| PLAY-01 | Phase 5 | Pending |
| PLAY-02 | Phase 5 | Pending |
| PLAY-03 | Phase 5 | Pending |
| PLAY-04 | Phase 5 | Pending |
| PLAY-05 | Phase 5 | Pending |
| PLAY-06 | Phase 5 | Pending |
| PLAY-07 | Phase 5 | Pending |
| PLAY-08 | Phase 5 | Pending |
| PLAY-09 | Phase 5 | Pending |
| PLAY-10 | Phase 5 | Pending |
| PLAY-11 | Phase 5 | Pending |
| PLAY-12 | Phase 5 | Pending |
| PLAY-13 | Phase 5 | Pending |
| PLAY-14 | Phase 5 | Pending |
| N8N-01 | Phase 6 | Pending |
| N8N-02 | Phase 6 | Pending |
| N8N-03 | Phase 6 | Pending |
| N8N-04 | Phase 6 | Pending |
| N8N-05 | Phase 6 | Pending |
| N8N-06 | Phase 6 | Pending |
| N8N-07 | Phase 6 | Pending |
| N8N-08 | Phase 6 | Pending |
| N8N-09 | Phase 6 | Pending |
| N8N-10 | Phase 6 | Pending |
| DESIGN-01 | Phase 1 | Pending |
| DESIGN-02 | Phase 1 | Pending |
| DESIGN-03 | Phase 1 | Pending |
| DESIGN-04 | Phase 1 | Pending |
| DESIGN-05 | Phase 1 | Pending |
| DESIGN-06 | Phase 1 | Pending |
| DESIGN-07 | Phase 1 | Pending |
| DESIGN-08 | Phase 3 | Pending |
| DESIGN-09 | Phase 1 | Pending |
| DESIGN-10 | Phase 1 | Pending |
| DEPLOY-01 | Phase 1 | Pending |
| DEPLOY-02 | Phase 1 | Pending |
| DEPLOY-03 | Phase 7 | Pending |
| DEPLOY-04 | Phase 7 | Pending |
| DEPLOY-05 | Phase 7 | Pending |

**Coverage:**
- v1 requirements: 54 total
- Mapped to phases: 54
- Unmapped: 0

---
*Requirements defined: 2026-01-21*
*Last updated: 2026-01-22 after roadmap creation*
