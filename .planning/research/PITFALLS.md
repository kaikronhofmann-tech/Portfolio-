# Pitfalls Research

**Domain:** Developer Portfolio Websites with Interactive Features
**Researched:** 2026-01-21
**Confidence:** MEDIUM-HIGH

## Critical Pitfalls

### Pitfall 1: The Performance Death Spiral (Glassmorphism + Canvas + Code Editors)

**What goes wrong:**
Portfolio loads slowly (>3 seconds) or stutters on interaction, immediately creating negative impression with recruiters. The combination of glassmorphism blur effects, canvas-based games, and heavy code editor bundles creates a compound performance problem where each individually acceptable feature becomes collectively unacceptable.

**Why it happens:**
Developers focus on showcasing technical skills through impressive features without measuring cumulative performance impact. Glassmorphism's backdrop-filter is GPU-intensive, Monaco Editor adds 2-5MB to bundle size, and canvas games require constant 60fps rendering. Testing on high-end development machines masks problems that appear on recruiter's laptops.

**How to avoid:**
- **Set performance budget before building:** <2.5s LCP, <200ms INP (Core Web Vitals thresholds)
- **Choose lightweight alternatives:** Ace Editor (98KB) instead of Monaco (2MB+) for code editor features
- **Lazy load heavy features:** Load games/editors only when user navigates to them, not on initial page load
- **Test glassmorphism on mobile:** Use backdrop-filter sparingly; provide high-opacity fallbacks for older devices
- **Measure constantly:** Use Lighthouse CI in development, not just before deployment

**Warning signs:**
- Lighthouse score below 90 on performance
- Initial bundle size exceeding 500KB (before code splitting)
- Frame drops in Chrome DevTools Performance panel during glassmorphism hover effects
- Canvas game running below 55fps on mid-range devices
- Time to Interactive (TTI) exceeding 3 seconds

**Phase to address:**
Phase 1 (Foundation) - Establish performance budget and monitoring infrastructure before any features

---

### Pitfall 2: Mobile Touch Control Nightmare

**What goes wrong:**
Canvas games that work perfectly with keyboard/mouse become unplayable on mobile. Touch events conflict with browser scroll gestures, causing the page to scroll instead of the game responding. Games feel sluggish or unresponsive. Recruiters testing on phones (increasingly common) encounter broken experiences.

**Why it happens:**
Developers build and test on desktop, adding mobile support as an afterthought. Touch events have fundamentally different behavior than mouse events (multitouch, gesture conflicts, no hover state). The browser's default scroll behavior conflicts with canvas touch interactions unless explicitly prevented.

**How to avoid:**
- **preventDefault() is mandatory:** Call on touchstart/touchmove/touchend to prevent browser scrolling
- **Design touch-first controls:** Large touch targets (min 44x44px), visual feedback for touch, no hover-dependent features
- **Test on real devices early:** Emulators don't accurately simulate touch event timing and gesture conflicts
- **Implement touch detection:** Show appropriate control schemes (WASD instructions on desktop, touch instructions on mobile)
- **Account for viewport issues:** Prevent canvas dragging by ensuring canvas matches window size exactly

**Warning signs:**
- Page scrolls when trying to interact with canvas games on mobile
- Touch events fire intermittently or not at all
- Visual artifacts (light-blue overlays) appearing on canvas during touch
- Game responds to first touch but not subsequent touches
- Recruiter mentions "didn't work on my phone" in feedback

**Phase to address:**
Phase 2 (Interactive Features) - Build mobile touch support concurrently with game development, not after

---

### Pitfall 3: The "Works in Postman" N8n Integration Trap

**What goes wrong:**
N8n webhook integrations work perfectly in Postman but fail with CORS errors when called from the portfolio website. Workflow demos fail during live recruiter viewings. Error messages like "Access-Control-Allow-Credentials header must be 'true'" appear in console.

**Why it happens:**
Postman doesn't enforce CORS restrictions that browsers do. N8n's default CORS configuration is restrictive, requiring explicit environment variables. Developers test with localhost, which has different CORS behavior than production domains. Credential mode and allowed origins mismatch.

**How to avoid:**
- **Configure N8n CORS variables upfront:**
  - `WEBHOOK_CORS_ALLOWED_ORIGINS` (specific domains, never '*' in production)
  - `WEBHOOK_CORS_ALLOWED_METHODS` (GET, POST, OPTIONS)
  - `WEBHOOK_CORS_ALLOWED_HEADERS` (Content-Type, Authorization)
  - `N8N_ALLOW_CREDENTIALS=true`
- **Test from actual frontend early:** Don't rely on Postman; test from deployed preview URLs
- **Handle preflight OPTIONS requests:** Ensure N8n responds correctly to CORS preflight
- **Implement error handling UI:** Show meaningful message if webhook fails, not silent failure
- **Consider proxy pattern:** Route webhook calls through your backend to avoid CORS entirely

**Warning signs:**
- CORS errors in browser console but Postman works
- Requests succeed without credentials but fail with credentials
- Different behavior between localhost and production
- GET requests blocked but POST requests work
- Webhook returns 500 errors without clear cause

**Phase to address:**
Phase 3 (Third-party Integrations) - Set up CORS configuration and test from browser before building UI

---

### Pitfall 4: PDF Export Feature Bloat and Failure

**What goes wrong:**
Business card creator's PDF/PNG export takes 10+ seconds to generate, freezes the browser, produces pixelated output, or fails entirely on complex designs with glassmorphism effects. File sizes are massive (5MB+ for a simple card). Generated PDFs have non-selectable text.

**Why it happens:**
html2canvas + jsPDF approach renders everything as images, creating large files with quality issues. Glassmorphism's backdrop-filter doesn't render correctly in html2canvas. Complex CSS (flexbox, grid, web fonts) fails to render properly. Developers test with simple designs that don't stress the system.

**How to avoid:**
- **Set realistic expectations:** Server-side rendering (Puppeteer) produces better results but adds complexity
- **Simplify export designs:** Create export-specific stylesheets that remove problematic CSS (backdrop-filter, complex animations)
- **Configure html2canvas properly:**
  - `scale: 2` for crisper output (but larger files)
  - `backgroundColor: '#ffffff'` for transparent elements
  - `useCORS: true` for external images
- **Show progress indicators:** Long operations need visual feedback (spinner, progress bar)
- **Test with complex designs:** Glassmorphism, custom fonts, gradients—test worst case
- **Consider alternatives:** Server-side PDF generation or simpler canvas-only rendering

**Warning signs:**
- Browser "page unresponsive" warnings during export
- Exported PDFs look different from preview
- Glassmorphism effects missing or rendering as solid colors
- Text rendering as images (not selectable)
- Export fails silently without error messages

**Phase to address:**
Phase 4 (Advanced Features) - Build export with realistic complexity tests from the start

---

### Pitfall 5: Sanity CMS Query Performance Degradation

**What goes wrong:**
GROQ queries that load instantly during development with 10 test posts become painfully slow (5+ seconds) in production with 100+ posts. Image-heavy portfolio pages load slowly despite Sanity's image CDN. count(*[references()]) queries lock up the browser.

**Why it happens:**
GROQ query engine must load all documents into memory when filters can't be optimized. Multiple separate queries compound latency. Image optimization not configured properly (missing sizes attribute, not using AVIF format). Over-fetching data in projections.

**How to avoid:**
- **Design filterable queries:** Ensure queries can do filtered fetches (avoid operations that load all docs)
- **Avoid expensive operations:** Never use `count(*[references()])` - maintain manual counts instead
- **Fetch in one query:** Use GROQ projections to get everything needed, don't make multiple requests
- **Implement proper image optimization:**
  - Use AVIF format over WebP (superior compression)
  - Add sizes attribute to Image components
  - Configure lower quality settings (60-80) for faster loads
  - Can reduce network payload by 60%+
- **Field-based pagination:** Don't use slicing for pagination, use field-based approach
- **Monitor query parse time:** Large GROQ queries (hundreds of KB) are slow to parse

**Warning signs:**
- Queries fast with test data, slow with production data
- Network tab shows long wait times for Sanity API calls
- Images loading at full resolution instead of optimized sizes
- Browser memory usage climbing during CMS queries
- Query execution times exceeding 1 second

**Phase to address:**
Phase 5 (CMS Integration) - Test with production-scale data volumes before launch

---

### Pitfall 6: Canvas Game Animation Frame Rate Inconsistency

**What goes wrong:**
Games run at 60fps on developer's 144Hz monitor but run too fast (144fps) or too slow (30fps) on different devices. Game physics break at non-60fps frame rates. Animations stutter when browser tab loses focus or device enters power-saving mode.

**Why it happens:**
requestAnimationFrame runs at display refresh rate, which varies (60Hz, 120Hz, 144Hz). Naive implementations tie game logic directly to frame rate. Browsers throttle requestAnimationFrame when tabs aren't focused. Delta time calculations missing or incorrect.

**How to avoid:**
- **Implement delta time properly:** Calculate time between frames, scale all movement/physics by delta
- **Frame rate limiting:** Target 60fps even on 144Hz displays for consistent behavior
- **Separate update and render:** Game logic update rate independent of render rate
- **Handle focus loss gracefully:** Pause game when tab loses focus, resume on focus
- **Monitor frame timing:** Detect frames exceeding 50ms (below 20fps), show warning or reduce quality
- **Test on various refresh rates:** 60Hz, 120Hz, with/without focus, in power-saving mode

**Warning signs:**
- Game runs at different speeds on different monitors
- Physics become unstable at non-60fps frame rates
- Animations stutter when switching browser tabs
- Game becomes unplayable in low-power mode
- Frame time varies wildly (10ms to 50ms between frames)

**Phase to address:**
Phase 2 (Interactive Features) - Build proper game loop architecture before implementing game logic

---

### Pitfall 7: "Showcasing Everything" Portfolio Bloat

**What goes wrong:**
Portfolio tries to demonstrate every skill, resulting in overwhelming, unfocused experience. Recruiters spend 30 seconds before bouncing. Navigation is confusing. Interactive features compete for attention. Key accomplishments buried under less impressive projects.

**Why it happens:**
Anxiety about proving competence leads to including everything. "More is better" mindset. Lack of clear target audience (applying for game dev vs. backend vs. fullstack roles needs different emphasis). Developers showcase technical complexity rather than business value.

**How to avoid:**
- **Curate ruthlessly:** 8-12 best projects, not everything you've built
- **Lead with strongest work:** First 3 projects should be most impressive for target role
- **Focus on business value:** "Increased conversion by 40%" not "Used React hooks"
- **One hero interactive feature:** Don't compete Dino game, Tetris, Snake, and editor for attention—pick one hero, others secondary
- **Progressive disclosure:** Summary view first, detail on interaction, not everything at once
- **Target-specific versions:** Consider different landing pages for different roles

**Warning signs:**
- Portfolio has more than 15 projects listed
- No clear hierarchy (everything same visual weight)
- Visitors spend less than 1 minute on site
- Feedback mentions "overwhelming" or "not sure what you do"
- Projects listed in chronological order instead of by relevance

**Phase to address:**
Phase 0 (Planning) - Define target audience and curate project list before any development

---

## Technical Debt Patterns

Shortcuts that seem reasonable but create long-term problems.

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Skip lazy loading, load all features upfront | Simpler code, faster development | Poor initial page load (>5s), bad Core Web Vitals | Never—lazy loading is essential for multi-feature portfolios |
| Use Monaco Editor for all code editing features | Best-in-class features, VS Code experience | 2MB+ bundle size, slow load times | Only if code editing is the primary portfolio feature (rare) |
| Test only on development machine | Faster iteration, no device setup | Miss mobile issues, performance problems on real hardware | Never—recruiters use variety of devices |
| Hard-code production URLs in client code | Quick to implement | CORS issues, can't test locally, security risks | Never—use environment variables from day one |
| Skip performance budgets and monitoring | Faster initial development | Performance degrades unnoticed, expensive to fix later | Never—establish budgets in Phase 1 |
| Implement touch controls after desktop version works | Desktop-first easier to test | Touch becomes bolt-on, feels unnatural | Acceptable for desktop-only features (admin panels) |
| Use localStorage for CMS caching without invalidation | Faster perceived performance | Stale content shown to users, hard to debug | Only with proper cache invalidation strategy |
| Export glassmorphism designs to PDF as-is | Reuse existing styles | Fails to render, users see broken output | Never—create export-specific styles |

---

## Integration Gotchas

Common mistakes when connecting to external services.

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| N8n webhooks | Testing only with Postman, not from browser | Configure CORS variables first, test from actual frontend on real domain |
| Sanity images | Using default image URLs without optimization | Configure AVIF format, sizes attribute, quality settings in next.config |
| AI API calls (business card generation) | Making calls directly from frontend | Proxy through edge function to hide API keys, add rate limiting |
| Canvas game assets | Loading all game assets on page load | Lazy load per-game assets only when user starts that specific game |
| Monaco/Ace editor themes | Loading all themes upfront | Load only default theme, lazy load others on user selection |
| PDF generation | Using client-side only approach for all cases | Evaluate server-side rendering (Puppeteer) for complex exports |
| Environment variables | Different values for dev/preview/production causing CORS | Document all required env vars, validate on deployment, use preview URLs for testing |

---

## Performance Traps

Patterns that work at small scale but fail as usage grows.

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| Unoptimized GROQ queries with references | Fast with 10 posts, slow with 100+ | Use filterable queries, avoid count(*[references()]), fetch in single query | >50 CMS documents |
| No code splitting for games/editors | Works fine with fast connection | Lazy load routes, dynamic imports for heavy features | Initial bundle >500KB |
| Rendering all portfolio projects at once | Smooth with 5 projects | Virtual scrolling or pagination for project lists | >12 projects |
| Full-resolution images from Sanity | Loads quickly on gigabit connection | Configure image optimization with sizes, AVIF, lower quality | Mobile networks, image-heavy pages |
| Canvas game with no frame rate limiting | Smooth on 60Hz displays | Implement delta time, cap at 60fps, separate update/render | 120Hz+ displays, low-power mode |
| Glassmorphism on all elements | Beautiful on desktop, fine on new phones | Use sparingly, provide high-opacity fallbacks, test on 3+ year old devices | Mid-range mobile devices, older browsers |
| Synchronous PDF generation blocking UI | Acceptable for simple cards | Async with progress indicators, Web Workers for heavy processing | Complex designs, glassmorphism effects |

---

## Security Mistakes

Domain-specific security issues beyond general web security.

| Mistake | Risk | Prevention |
|---------|------|------------|
| Exposing N8n webhook URLs with no authentication | Attackers can trigger workflows, consume API quota | Implement webhook signatures, rate limiting, input validation |
| AI API keys in frontend code | Keys stolen, quota abuse, financial liability | Proxy through edge functions, implement rate limiting per user session |
| CORS set to `*` in production | Any site can call your APIs, CSRF attacks | Specify exact allowed origins, never wildcard in production |
| No input sanitization on business card generator | XSS attacks via injected scripts in card content | Sanitize all user input, use Content Security Policy (CSP) headers |
| Storing sensitive data in localStorage | Accessible to XSS, persists across sessions | Use sessionStorage with short expiry, never store API keys |
| No rate limiting on webhook-triggered workflows | DoS attacks, unexpected costs from cloud functions | Implement per-IP rate limiting, budget alerts on cloud providers |
| Trusting user-provided URLs for image uploads | SSRF attacks, loading malicious content | Validate URL domains, use Sanity's image pipeline with validation |

---

## UX Pitfalls

Common user experience mistakes in this domain.

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| Auto-playing multiple canvas games on page load | Chaos, performance issues, confusing | Show preview images, start game only on user click |
| No loading indicators for slow operations (PDF export) | Appears broken, user clicks repeatedly | Clear progress indicators, disable buttons during processing, show estimated time |
| Glassmorphism reducing text readability | Recruiters can't read content, accessibility failure | High contrast text, solid backgrounds for body text, glassmorphism only for decorative elements |
| Touch controls with no visual feedback | Users unsure if input registered | Visual feedback for all touch interactions (ripples, highlights) |
| Mobile games requiring landscape orientation without indication | Users confused why game isn't responding | Detect orientation, show clear message to rotate device |
| Projects showcased without context | Recruiters see tech without business value | Every project needs: problem, solution, impact (metrics), your specific role |
| Broken or slow demos during live recruiting calls | Missed opportunity, bad impression | Prepare video recordings as backup, test on video call bandwidth |
| Interactive features requiring too much explanation | Recruiters won't figure it out | Onboarding tooltips, auto-play demo video, "How to play" instructions |

---

## "Looks Done But Isn't" Checklist

Things that appear complete but are missing critical pieces.

- [ ] **Canvas games:** Often missing touch controls—verify works on mobile Chrome/Safari with actual touch
- [ ] **Code editor:** Often missing syntax highlighting for target language—verify Monaco/Ace configured for all showcased languages
- [ ] **Glassmorphism:** Often missing fallbacks for unsupported browsers—verify appearance in Firefox (weaker backdrop-filter), older Safari
- [ ] **PDF export:** Often missing error handling for failed exports—verify error UI shows when html2canvas fails
- [ ] **N8n workflows:** Often missing CORS configuration for production domain—verify works from deployed URL, not just localhost
- [ ] **Sanity images:** Often missing optimization configuration—verify images load as AVIF with proper sizes, check network payload
- [ ] **Performance budget:** Often measured only on desktop—verify Lighthouse mobile score >90, test on real mid-range device
- [ ] **Project descriptions:** Often missing business impact—verify each project shows metrics/results, not just technology used
- [ ] **404/error pages:** Often using default Next.js pages—verify custom error pages match design, guide users back
- [ ] **Analytics:** Often installed but events not firing—verify key interactions tracked (game plays, PDF exports, project views)
- [ ] **SEO meta tags:** Often missing OpenGraph/Twitter cards—verify previews look good when shared on LinkedIn, Twitter
- [ ] **Accessibility:** Often keyboard navigation broken in canvas features—verify tab order, ARIA labels, keyboard shortcuts documented

---

## Recovery Strategies

When pitfalls occur despite prevention, how to recover.

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Poor initial page load performance | MEDIUM | Implement route-based code splitting, lazy load games/editors, defer non-critical CSS |
| Mobile touch controls broken | MEDIUM | Add touch event handlers with preventDefault(), redesign for touch-first interactions |
| N8n CORS issues in production | LOW | Add environment variables, redeploy, test with production domain |
| PDF export slow/failing | HIGH | Refactor to use simpler export-specific styles, or pivot to server-side generation (major change) |
| Sanity queries slow with production data | MEDIUM | Rewrite queries to be filterable, remove expensive operations, implement caching layer |
| Game frame rate inconsistent | MEDIUM | Refactor game loop to use delta time, separate update/render, add frame rate limiter |
| Portfolio feels overwhelming | LOW-MEDIUM | Curate down to top 8 projects, add clear visual hierarchy, simplify navigation |
| Glassmorphism poor performance on mobile | LOW | Add CSS media queries with high-opacity fallbacks, reduce blur radius, test on target devices |
| Canvas games running at wrong speed on different refresh rates | MEDIUM | Implement proper delta time calculations, frame rate limiting, physics timestep fixes |
| Code editor bundle too large | MEDIUM | Switch from Monaco to Ace, or lazy load Monaco only for editor-specific routes |
| API keys exposed in frontend | HIGH (URGENT) | Immediately revoke keys, implement edge function proxy, add rate limiting |
| Text unreadable over glassmorphism | LOW | Increase background opacity, add text shadow, use solid backgrounds for important text |

---

## Pitfall-to-Phase Mapping

How roadmap phases should address these pitfalls.

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| Performance death spiral | Phase 1: Foundation | Lighthouse CI >90, bundle <500KB, LCP <2.5s on 4G |
| Mobile touch control nightmare | Phase 2: Interactive Features | Manual test on 3 real devices (iOS, Android), no scroll conflicts |
| N8n integration CORS trap | Phase 3: Third-party Integrations | Successful webhook call from production domain preview |
| PDF export bloat and failure | Phase 4: Advanced Features | Export test with most complex design, verify <5s generation, <1MB file |
| Sanity query performance degradation | Phase 5: CMS Integration | Load test with 100+ documents, query time <500ms |
| Canvas game frame rate inconsistency | Phase 2: Interactive Features | Test on 60Hz and 144Hz displays, delta time implemented correctly |
| "Showcasing everything" bloat | Phase 0: Planning | Curated to 8-12 projects, clear target audience defined |
| Glassmorphism mobile performance | Phase 1: Foundation | Test on 3+ year old device, verify no frame drops on scroll |
| Code editor bundle size | Phase 2: Interactive Features | Bundle analysis shows <200KB for editor feature chunk |
| No loading indicators | Phase 4: Advanced Features | All operations >1s have progress indicators |
| Broken error handling | Phase 6: Polish | Error boundaries implemented, user-friendly error messages |
| Missing accessibility | Phase 6: Polish | Keyboard navigation works, WCAG AA compliance verified |

---

## Sources

### Developer Portfolio Mistakes
- [5 Mistakes Developers Make in Their Portfolio Websites](https://www.devportfoliotemplates.com/blog/5-mistakes-developers-make-in-their-portfolio-websites)
- [Common mistakes when creating a portfolio](https://www.wix.com/blog/common-portfolio-mistakes)
- [8 Software Developer portfolio website mistakes](https://coachfullstack.com/posts/8-software-developer-portfolio-website-mistakes/)
- [How to Avoid Common Web Developer Portfolio Mistakes](https://www.linkedin.com/advice/0/what-most-important-things-avoid-your-web-developer-lk51e)

### Canvas Game Performance
- [Optimizing canvas - Web APIs | MDN](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas)
- [Improving HTML5 Canvas performance](https://web.dev/canvas-performance/)
- [HTML5 Canvas Performance optimization](https://gist.github.com/jaredwilli/5469626)
- [Increase the Performance of Your Games using Canvas](https://gitnation.com/contents/increase-the-performance-of-your-games-using-canvas)

### Glassmorphism Performance
- [Glassmorphism: What It Is and How to Use It in 2026](https://invernessdesignstudio.com/glassmorphism-what-it-is-and-how-to-use-it-in-2026)
- [Glassmorphism Meets Accessibility](https://axesslab.com/glassmorphism-meets-accessibility-can-frosted-glass-be-inclusive/)
- [Dark Glassmorphism: The Aesthetic That Will Define UI in 2026](https://medium.com/@developer_89726/dark-glassmorphism-the-aesthetic-that-will-define-ui-in-2026-93aa4153088f)
- [Mobile UI Trends 2026: Glassmorphism to Spatial Computing](https://www.sanjaydey.com/mobile-ui-trends-2026-glassmorphism-spatial-computing/)

### Code Editor Performance
- [Comparing Code Editors: Ace, CodeMirror and Monaco](https://blog.replit.com/code-editors)
- [Ace vs Monaco Editor comparison](https://stackshare.io/stackups/ace-vs-monaco-editor)
- [monaco-editor bundle size analysis](https://bundlephobia.com/package/monaco-editor)
- [From ACE to Monaco editor: A journey to modernized code editing](https://halon.io/blog/traveling-from-ace-to-monaco-editor)

### Portfolio Performance Metrics
- [20+ Interesting Website Speed Statistics (2026)](https://www.sitebuilderreport.com/website-speed-statistics)
- [49+ Website Load Time Statistics (2026)](https://www.emailvendorselection.com/website-load-time-statistics/)
- [13 Metrics to Measure Website Performance in 2026](https://nitropack.io/blog/website-performance-metrics/)

### Touch Controls
- [Mobile touch controls - MDN](https://developer.mozilla.org/en-US/docs/Games/Techniques/Control_mechanisms/Mobile_touch)
- [Pitfalls When Writing a Canvas Game for Android](https://www.metaltoad.com/blog/pitfalls-when-writing-canvas-game-android)
- [Using Touch Events with the HTML5 Canvas](https://bencentra.com/code/2014/12/05/html5-canvas-touch-events.html)

### N8n CORS Issues
- [CORS Issue with n8n Webhooks](https://community.n8n.io/t/cors-issue-with-n8n-webhooks-get-requests-blocked-post-works-fine/127261)
- [Resolving CORS Issues in n8n Webhook Deployments](https://prosperasoft.com/blog/automation-tools/n8n/n8n-cors-issue/)
- [n8n Webhook CORS Issues - Railway](https://station.railway.com/questions/n8n-webhook-cors-issues-works-in-postm-3de6356e)

### Sanity CMS Performance
- [High performance GROQ | Sanity Docs](https://www.sanity.io/docs/developer-guides/high-performance-groq)
- [Image Optimization with Next.js and Sanity.io (Jan 2026)](https://medium.com/@drazen.bebic/image-optimization-with-next-js-and-sanity-io-6956b9ceae4f)
- [Optimizing Slow Sanity GROQ Queries](https://www.sanity.io/answers/slow-response-time-for-queries-in-sanity-io-project)

### PDF Export
- [jspdf + html2canvas performance issue](https://github.com/parallax/jsPDF/issues/2198)
- [HTML to PDF Made Easy with html2pdf.js](https://www.samgalope.dev/2024/06/26/exporting-web-content-as-pdf-with-html2pdf-js/)
- [Generate PDFs from HTML in React with jsPDF](https://www.nutrient.io/blog/how-to-convert-html-to-pdf-using-react/)

### requestAnimationFrame & Game Loops
- [Standardize your JavaScript games' framerate](https://chriscourses.com/blog/standardize-your-javascript-games-framerate-for-different-monitors)
- [Performant Game Loops in JavaScript](https://www.aleksandrhovhannisyan.com/blog/javascript-game-loop/)
- [Why Your React App Lags but This Canvas Game Runs at 60FPS](https://dev.to/yzbkaka_dev/why-your-react-app-lags-but-this-canvas-game-runs-at-60fps-2h1d)
- [JavaScript Game Debugging & Optimization Tips for 2025](https://playgama.com/blog/general/mastering-debugging-optimizing-javascript-for-game-development/)

---

*Pitfalls research for: Developer portfolio with canvas games, code editors, glassmorphism, and CMS integration*
*Researched: 2026-01-21*
*Confidence: MEDIUM-HIGH (verified against multiple 2025-2026 sources, cross-referenced official documentation)*
