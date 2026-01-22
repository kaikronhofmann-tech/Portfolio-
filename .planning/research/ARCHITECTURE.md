# Architecture Research

**Domain:** Developer Portfolio Websites
**Researched:** 2026-01-21
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     EDGE LAYER (Vercel)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  Middleware  │  │   Edge Func  │  │  Static CDN  │       │
│  │    (Auth)    │  │  (A/B Tests) │  │   (Assets)   │       │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘       │
│         │                 │                 │               │
├─────────┴─────────────────┴─────────────────┴───────────────┤
│                   PRESENTATION LAYER                         │
│  ┌─────────────────────────────────────────────────────┐    │
│  │            Next.js App Router (Server)               │    │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐│    │
│  │  │  Pages  │  │ Layouts │  │ Server  │  │  API    ││    │
│  │  │  (RSC)  │  │  (RSC)  │  │ Actions │  │ Routes  ││    │
│  │  └────┬────┘  └────┬────┘  └────┬────┘  └────┬────┘│    │
│  │       └────────────┴────────────┴────────────┘     │    │
│  └──────────────────────────────┬───────────────────────┘    │
│         ┌─────────────────────────┴──────────────┐           │
│         │     Client Components (Islands)         │           │
│         │  [Canvas] [Forms] [Animations] [Games]  │           │
│         └──────────────────────────────────────────┘           │
├─────────────────────────────────────────────────────────────┤
│                    DATA/INTEGRATION LAYER                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │ Sanity   │  │   N8n    │  │  Email   │  │   AI     │    │
│  │   CMS    │  │ Webhooks │  │  Service │  │  APIs    │    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| **Edge Middleware** | Auth verification, redirects, geo-routing | Next.js middleware with JWT verification (jose library) |
| **Server Components** | Data fetching, SEO, initial HTML render | App Router pages/layouts with direct API/CMS calls |
| **Client Islands** | Interactive features only | 'use client' components for canvas, forms, animations |
| **Server Actions** | Form mutations, data writes | Async functions with zod validation + revalidation |
| **API Routes** | Webhook receivers, third-party integrations | Route handlers in app/api/ directory |
| **CMS (Sanity)** | Content management, project data | Sanity Content Lake with GROQ queries |

## Recommended Project Structure

```
portfolio/
├── app/                        # Next.js App Router
│   ├── (marketing)/            # Route group for public pages
│   │   ├── layout.tsx          # Shared marketing layout
│   │   ├── page.tsx            # Homepage (hero)
│   │   ├── about/
│   │   │   └── page.tsx        # About page
│   │   ├── projects/
│   │   │   ├── page.tsx        # Projects listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx    # Individual project (SSG)
│   │   └── contact/
│   │       └── page.tsx        # Contact page
│   ├── (protected)/            # Route group for gated content
│   │   ├── middleware.ts       # Auth check
│   │   └── admin/
│   │       └── page.tsx        # Password-gated area
│   ├── api/                    # API routes
│   │   ├── webhooks/
│   │   │   └── n8n/
│   │   │       └── route.ts    # N8n webhook receiver
│   │   ├── email/
│   │   │   └── route.ts        # Email sending endpoint
│   │   └── ai/
│   │       └── route.ts        # AI content generation
│   ├── actions/                # Server Actions
│   │   ├── auth.ts             # Authentication actions
│   │   ├── contact.ts          # Contact form submission
│   │   └── projects.ts         # Project mutations
│   ├── layout.tsx              # Root layout
│   ├── globals.css             # Global styles + glassmorphism
│   └── middleware.ts           # Edge middleware (auth)
├── components/                 # React components
│   ├── ui/                     # Base UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── GlassPanel.tsx      # Glassmorphism wrapper
│   │   └── ...
│   ├── sections/               # Page sections
│   │   ├── Hero.tsx
│   │   ├── ProjectGrid.tsx
│   │   ├── Footer.tsx
│   │   └── ...
│   └── interactive/            # Client-side features
│       ├── CanvasGame.tsx      # 'use client' - canvas games
│       ├── CodeEditor.tsx      # 'use client' - live code
│       └── ContactForm.tsx     # 'use client' - form handling
├── lib/                        # Utilities and configurations
│   ├── sanity/
│   │   ├── client.ts           # Sanity client config
│   │   ├── queries.ts          # GROQ queries
│   │   └── schemas/            # Content schemas
│   ├── auth/
│   │   ├── jwt.ts              # JWT verification (jose)
│   │   └── middleware.ts       # Auth helpers
│   ├── validations/
│   │   └── schemas.ts          # Zod validation schemas
│   ├── email/
│   │   └── send.ts             # Email service wrapper
│   └── utils.ts                # Shared utilities
├── public/                     # Static assets
│   ├── images/
│   ├── fonts/
│   └── favicon.ico
├── studio/                     # Sanity Studio (optional embedded)
│   ├── sanity.config.ts
│   └── schemas/
├── .env.local                  # Environment variables
├── middleware.ts               # Edge middleware (root)
├── next.config.js              # Next.js configuration
└── package.json
```

### Structure Rationale

- **Route Groups `(marketing)` / `(protected)`:** Organize routes without affecting URLs, allowing different layouts for public vs. gated content
- **Colocation in `/app`:** Next.js App Router encourages colocating route-specific components near their pages for clarity
- **Separate `/components`:** Shared components live outside `/app` for reusability across route groups
- **`/lib` for integrations:** All external service configurations (Sanity, auth, email, AI) centralized in `/lib` for maintainability
- **Server Actions in `/app/actions`:** Separates mutations from pages, making them reusable across forms and API routes
- **Client Islands Pattern:** Only components marked 'use client' ship JavaScript; canvas games, forms, and animations are isolated

## Architectural Patterns

### Pattern 1: Server-First with Client Islands

**What:** Render everything on the server by default (RSC), only hydrate interactive parts on the client

**When to use:** All pages except those requiring real-time interactivity (canvas, WebSocket, browser APIs)

**Trade-offs:**
- **Pros:** Faster TTFB, better SEO, smaller JS bundles, automatic code splitting
- **Cons:** Requires understanding of server/client boundaries, can't use browser APIs in RSC

**Example:**
```typescript
// app/projects/page.tsx (Server Component - default)
import { client } from '@/lib/sanity/client'
import ProjectGrid from '@/components/sections/ProjectGrid'

export default async function ProjectsPage() {
  // Direct data fetching in Server Component
  const projects = await client.fetch(`*[_type == "project"] | order(date desc)`)

  return (
    <main>
      <h1>Projects</h1>
      {/* ProjectGrid can be Server Component too if no interactivity */}
      <ProjectGrid projects={projects} />
    </main>
  )
}

// components/interactive/CanvasGame.tsx (Client Component)
'use client'
import { useEffect, useRef } from 'react'

export function CanvasGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // Browser APIs only work here
    const ctx = canvasRef.current?.getContext('2d')
    // ... game logic
  }, [])

  return <canvas ref={canvasRef} />
}
```

### Pattern 2: Server Actions for Mutations

**What:** Use Server Actions for form submissions and data mutations instead of API routes

**When to use:** Contact forms, admin updates, newsletter signups, any POST/PUT/DELETE operation

**Trade-offs:**
- **Pros:** Type-safe, no manual API endpoint creation, automatic revalidation, progressive enhancement
- **Cons:** Must validate inputs (users can call directly), requires understanding of Server Actions security

**Example:**
```typescript
// app/actions/contact.ts
'use server'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters')
})

export async function submitContact(formData: FormData) {
  // CRITICAL: Always validate inputs (Server Actions are public HTTP endpoints)
  const result = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message')
  })

  if (!result.success) {
    return { error: result.error.flatten().fieldErrors }
  }

  // Send email via N8n webhook
  await fetch(process.env.N8N_WEBHOOK_URL!, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(result.data)
  })

  revalidatePath('/contact')
  return { success: true }
}

// components/interactive/ContactForm.tsx
'use client'
import { useFormState } from 'react-dom'
import { submitContact } from '@/app/actions/contact'

export function ContactForm() {
  const [state, formAction] = useFormState(submitContact, null)

  return (
    <form action={formAction}>
      <input name="name" required />
      {state?.error?.name && <span>{state.error.name}</span>}
      {/* ... rest of form */}
      <button type="submit">Send</button>
    </form>
  )
}
```

### Pattern 3: Edge Middleware for Authentication

**What:** Use Edge Middleware to verify authentication before requests reach protected routes

**When to use:** Password gates, admin areas, any route requiring authentication

**Trade-offs:**
- **Pros:** Runs closest to user (low latency), blocks unauthorized requests early, no server load
- **Cons:** Edge Runtime limitations (no Node.js APIs, no request body access), requires JWT-based auth

**Example:**
```typescript
// middleware.ts (root level)
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

export async function middleware(request: NextRequest) {
  // Only run on protected routes
  if (!request.nextUrl.pathname.startsWith('/admin')) {
    return NextResponse.next()
  }

  const token = request.cookies.get('auth-token')?.value

  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  try {
    // Verify JWT using jose (Edge Runtime compatible)
    const secret = new TextEncoder().encode(process.env.JWT_SECRET!)
    await jwtVerify(token, secret)

    return NextResponse.next()
  } catch (error) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

export const config = {
  matcher: ['/admin/:path*']
}
```

### Pattern 4: Sanity CMS Integration with ISR

**What:** Fetch content from Sanity at build time, revalidate periodically with ISR

**When to use:** Project pages, blog posts, profile data - content that changes occasionally but not in real-time

**Trade-offs:**
- **Pros:** Fast page loads (static), automatic updates without rebuild, CDN caching
- **Cons:** Content updates not instant (revalidation delay), requires webhook setup for immediate updates

**Example:**
```typescript
// lib/sanity/client.ts
import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-01-01',
  useCdn: true, // Use CDN for reads
})

// lib/sanity/queries.ts
import { defineQuery } from 'next-sanity'

export const projectsQuery = defineQuery(`
  *[_type == "project"] | order(date desc) {
    _id,
    title,
    slug,
    description,
    image,
    tags,
    githubUrl,
    liveUrl
  }
`)

// app/projects/[slug]/page.tsx
import { client } from '@/lib/sanity/client'
import { projectsQuery } from '@/lib/sanity/queries'

// ISR: Revalidate every 60 seconds
export const revalidate = 60

export async function generateStaticParams() {
  const projects = await client.fetch(projectsQuery)
  return projects.map((project) => ({ slug: project.slug.current }))
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = await client.fetch(
    `*[_type == "project" && slug.current == $slug][0]`,
    { slug: params.slug }
  )

  return <ProjectDetail project={project} />
}
```

## Data Flow

### Request Flow (Marketing Pages)

```
[User visits /projects]
    ↓
[Edge Middleware] → (no auth needed, pass through)
    ↓
[Server Component] → [Sanity Client] → [Sanity Content Lake]
    ↓                        ↓                  ↓
[Generate HTML] ← [Transform Data] ← [GROQ Query Result]
    ↓
[Send HTML + minimal JS for Client Islands]
    ↓
[Browser renders instantly]
    ↓
[Client Islands hydrate] (canvas, forms)
```

### Request Flow (Protected Pages)

```
[User visits /admin]
    ↓
[Edge Middleware]
    ↓
[Check JWT cookie]
    ├─ Valid → [Pass to Server Component]
    └─ Invalid → [Redirect to /login]
```

### Form Submission Flow

```
[User submits contact form]
    ↓
[Client Component] → [Server Action]
    ↓                      ↓
[Progressive]       [Validate with Zod]
[Enhancement]              ↓
                   [N8n Webhook POST]
                           ↓
                   [N8n processes] → [Send email] → [Store in DB]
                           ↓
                   [Return success]
                           ↓
                   [Revalidate cache]
                           ↓
                   [Update UI]
```

### CMS Content Update Flow

```
[Editor updates project in Sanity Studio]
    ↓
[Sanity Content Lake updated]
    ↓
[Webhook triggers] (optional for instant updates)
    ↓
[Next.js API route receives webhook]
    ↓
[revalidateTag('projects') or revalidatePath('/projects')]
    ↓
[Next build regenerates affected pages]
    ↓
[Updated content visible after 60s max (ISR) or instantly (webhook)]
```

### Key Data Flows

1. **Static Content Flow:** Sanity CMS → Build Time Fetch → Static HTML → CDN → User (fastest, for projects/blog)
2. **Interactive Feature Flow:** User interaction → Client Component → Server Action → External API → Response → UI Update
3. **Authentication Flow:** Login → JWT creation → httpOnly cookie → Edge Middleware verification → Protected route access
4. **Webhook Integration Flow:** External service (N8n) → API Route (/api/webhooks/n8n) → Process payload → Revalidate cache

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| **0-10k visitors/month** | Current architecture sufficient: Static pages on Vercel Edge, Sanity CMS, simple password auth |
| **10k-100k visitors/month** | Add: Redis cache for session storage, implement rate limiting on API routes/Server Actions, optimize glassmorphism CSS (reduce blur on mobile) |
| **100k-1M visitors/month** | Add: CDN for heavy assets (Cloudflare Images), database for analytics (Vercel Postgres), move N8n webhooks to dedicated queue (Inngest/QStash) |
| **1M+ visitors/month** | Consider: Separate API backend (Railway/Fly.io), edge caching strategy with Vercel KV, monitor Core Web Vitals aggressively |

### Scaling Priorities

1. **First bottleneck: Glassmorphism CSS performance on mobile**
   - **Symptom:** Laggy scrolling, poor Frame Rate on older devices
   - **Fix:** Limit `backdrop-filter` to 2-3 elements per viewport, reduce blur radius to 6-8px on mobile, use `will-change` hints, provide fallback backgrounds

2. **Second bottleneck: Server Action rate limiting**
   - **Symptom:** Contact form spam, webhook abuse
   - **Fix:** Implement rate limiting with Vercel KV or Upstash Redis, add CAPTCHA to forms, authenticate webhook requests with signatures

3. **Third bottleneck: Sanity API request costs**
   - **Symptom:** High API usage costs as traffic grows
   - **Fix:** Increase ISR revalidation interval (60s → 300s), implement client-side caching for non-critical data, use `useCdn: true` in Sanity client

## Anti-Patterns

### Anti-Pattern 1: Over-relying on Middleware for Authentication

**What people do:** Only check authentication in middleware, skip verification in Server Components/Actions

**Why it's wrong:** Middleware can be bypassed (CVE-2025-29927), and Server Actions are public HTTP endpoints accessible directly

**Do this instead:**
```typescript
// WRONG: Only middleware check
// middleware.ts - check JWT
// app/admin/page.tsx - assume user is authenticated

// CORRECT: Defense-in-depth
// middleware.ts - check JWT (first layer)
// app/admin/page.tsx
export default async function AdminPage() {
  const user = await verifyAuth() // Second verification
  if (!user) redirect('/login')
  // ... rest of component
}

// app/actions/admin.ts - ALWAYS verify in Server Actions
'use server'
export async function updateProject(data: FormData) {
  const user = await verifyAuth() // CRITICAL: Verify again
  if (!user?.isAdmin) throw new Error('Unauthorized')
  // ... mutation logic
}
```

### Anti-Pattern 2: Using 'use client' Too Broadly

**What people do:** Mark entire page components as 'use client' to access hooks/interactivity

**Why it's wrong:** Sends all component code to browser, loses SSR benefits, increases bundle size, worse SEO

**Do this instead:**
```typescript
// WRONG: Entire page is client component
'use client'
import { useState } from 'react'

export default function ProjectsPage({ projects }) {
  const [filter, setFilter] = useState('')
  return (
    <div>
      <input onChange={(e) => setFilter(e.target.value)} />
      <ProjectList projects={projects} filter={filter} />
    </div>
  )
}

// CORRECT: Server Component wraps Client Island
// app/projects/page.tsx (Server Component)
import { client } from '@/lib/sanity/client'
import { ProjectFilter } from '@/components/interactive/ProjectFilter'

export default async function ProjectsPage() {
  const projects = await client.fetch('*[_type == "project"]')
  return (
    <div>
      {/* Only the interactive filter is client-side */}
      <ProjectFilter projects={projects} />
    </div>
  )
}

// components/interactive/ProjectFilter.tsx (Client Component)
'use client'
import { useState } from 'react'

export function ProjectFilter({ projects }) {
  const [filter, setFilter] = useState('')
  // ... client-side filtering logic
}
```

### Anti-Pattern 3: Direct Database/CMS Calls in Client Components

**What people do:** Import Sanity client in 'use client' components, expose API keys

**Why it's wrong:** Exposes credentials, can't use server-only APIs in edge runtime, defeats purpose of Server Components

**Do this instead:**
```typescript
// WRONG: Fetching in Client Component
'use client'
import { client } from '@/lib/sanity/client' // Exposes credentials!

export function ProjectList() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    client.fetch('*[_type == "project"]').then(setProjects)
  }, [])

  return <div>{projects.map(...)}</div>
}

// CORRECT: Fetch in Server Component, pass as props
// app/projects/page.tsx (Server Component)
import { client } from '@/lib/sanity/client'
import { ProjectList } from '@/components/sections/ProjectList'

export default async function ProjectsPage() {
  const projects = await client.fetch('*[_type == "project"]')
  return <ProjectList projects={projects} />
}

// components/sections/ProjectList.tsx (can be Server or Client)
export function ProjectList({ projects }) {
  return <div>{projects.map(...)}</div>
}
```

### Anti-Pattern 4: Excessive Glassmorphism Effects

**What people do:** Apply `backdrop-filter: blur()` to many elements, animate blurred elements

**Why it's wrong:** GPU-intensive, causes janky scrolling on mobile, poor Core Web Vitals scores

**Do this instead:**
```css
/* WRONG: Many blurred elements, animated blur */
.card, .header, .sidebar, .modal, .tooltip {
  backdrop-filter: blur(20px);
  transition: backdrop-filter 0.3s; /* Animating blur is expensive */
}

/* CORRECT: Limited, optimized glassmorphism */
.glass-panel {
  /* Limit to 2-3 elements per viewport */
  backdrop-filter: blur(8px); /* Lower blur radius */
  will-change: transform; /* Hint for hardware acceleration */

  /* Fallback for browsers without backdrop-filter */
  background: rgba(255, 255, 255, 0.8);
}

@supports (backdrop-filter: blur(8px)) {
  .glass-panel {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(8px);
  }
}

/* Mobile optimization */
@media (max-width: 768px) {
  .glass-panel {
    backdrop-filter: blur(4px); /* Reduce blur on mobile */
  }
}

/* NEVER animate backdrop-filter */
.glass-panel {
  transition: transform 0.3s, opacity 0.3s; /* Only animate cheap properties */
}
```

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| **Sanity.io** | Server Component fetch with ISR | Use `createClient` with `useCdn: true`, fetch in async Server Components, revalidate every 60s |
| **N8n Webhooks** | API Route receivers with signature verification | POST to `/api/webhooks/n8n`, validate with shared secret, process async, return 200 quickly |
| **Email Service** | Server Action → N8n → Email provider | Avoid direct SMTP in Server Actions (timeout risk), delegate to N8n for retry logic |
| **AI APIs** | API Route with streaming | Use Route Handlers for AI content generation, stream responses with `ReadableStream` for better UX |
| **Vercel Edge** | Middleware + Edge Functions | Auth checks in middleware, A/B tests in Edge Functions, deploy globally for <50ms latency |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| **Server Component ↔ Client Component** | Props (serializable only) | Pass data down, can't pass functions/class instances, use Server Actions for client→server |
| **Client Component ↔ Server Action** | Direct import + invocation | Import Server Action in Client Component, call as async function, handle loading states |
| **Page ↔ Layout** | Shared state via URL params | Layouts don't re-render on navigation, use `searchParams` or context for shared state |
| **API Route ↔ Server Action** | Generally avoid | Prefer Server Actions for mutations; use API Routes only for webhooks/third-party integrations |
| **Middleware ↔ Page** | Request headers/cookies | Middleware can read/write headers and cookies, pages access via `headers()` and `cookies()` |

## Build Order Implications

### Phase 1: Foundation (Week 1)
- Set up Next.js 15 with App Router
- Configure Vercel deployment
- Implement basic glassmorphism design system
- Create layout structure (header, footer)

**Why first:** Establishes development environment and visual foundation

### Phase 2: Static Content (Week 2)
- Build marketing pages (hero, about) as Server Components
- Set up Sanity CMS with basic schemas (projects, profile)
- Implement project listing and detail pages with ISR
- Add static assets (images, fonts)

**Why second:** Provides visible progress, tests CMS integration early

**Dependency:** Requires Phase 1 foundation

### Phase 3: Interactive Features (Week 3)
- Build contact form with Server Actions
- Add canvas games as Client Islands
- Implement live code editor
- Optimize Client Component boundaries

**Why third:** Adds interactivity after content is solid

**Dependency:** Requires Phase 2 content structure to embed interactive elements

### Phase 4: Integrations (Week 4)
- Set up N8n webhook receivers (API routes)
- Integrate email sending via N8n
- Add AI content generation endpoints
- Implement webhook-triggered revalidation

**Why fourth:** External dependencies, requires working forms/actions from Phase 3

**Dependency:** Requires Phase 3 Server Actions to trigger webhooks

### Phase 5: Authentication & Polish (Week 5)
- Add Edge Middleware for auth
- Implement JWT-based password gate
- Set up admin area
- Performance optimization (glassmorphism, lazy loading)
- Mobile responsiveness testing

**Why last:** Security layer best added when core features are stable

**Dependency:** All previous phases complete

## Sources

- [Next.js App Router Project Structure](https://nextjs.org/docs/app/getting-started/project-structure)
- [Next.js Architecture in 2026 — Server-First, Client-Islands, and Scalable App Router Patterns](https://www.yogijs.tech/blog/nextjs-project-architecture-app-router)
- [Modern Full Stack Application Architecture Using Next.js 15+](https://softwaremill.com/modern-full-stack-application-architecture-using-next-js-15/)
- [Sanity.io + Next.js 15 Integration Guide](https://medium.com/@matijazib/integrating-sanity-io-with-next-js-15-a-step-by-step-guide-0d82863d1da4)
- [Next.js Server Actions Security](https://nextjs.org/docs/app/guides/data-security)
- [Next.js Middleware Authentication Patterns](https://clerk.com/articles/complete-authentication-guide-for-nextjs-app-router)
- [Next.js in 2026: Mastering Middleware, Server Actions, and Edge Functions](https://medium.com/@Amanda0/next-js-in-2026-mastering-middleware-server-actions-and-edge-functions-for-full-stack-d4ce24d61eea)
- [Glassmorphism Performance Optimization](https://medium.com/@developer_89726/dark-glassmorphism-the-aesthetic-that-will-define-ui-in-2026-93aa4153088f)
- [Vercel Edge Functions Architecture](https://vercel.com/docs/functions/runtimes/edge)
- [N8n Webhook Integration Patterns](https://www.jsraiwebstudio.com/webhooks-class-n8n-build-real-time-automation/)
- [The Anthology of a Creative Developer: A 2026 Portfolio](https://dev.to/nk2552003/the-anthology-of-a-creative-developer-a-2026-portfolio-56jp)

---
*Architecture research for: Developer Portfolio Websites*
*Researched: 2026-01-21*
