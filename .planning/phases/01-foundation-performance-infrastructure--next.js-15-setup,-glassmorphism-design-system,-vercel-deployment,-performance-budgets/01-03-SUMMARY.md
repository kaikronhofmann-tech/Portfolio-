---
phase: 01-foundation-performance-infrastructure
plan: 03
subsystem: infra
tags: [vercel, deployment, ci-cd, nextjs]

# Dependency graph
requires:
  - phase: 01-01
    provides: "Next.js 16 project with Turbopack and Tailwind CSS 4"
provides:
  - "Vercel deployment with automatic preview URLs"
  - "CI/CD pipeline triggered by git push"
  - "Production URL: https://kai-portfolio-tan.vercel.app"
  - "Deployment configuration in vercel.json"
affects: [01-04-performance-monitoring, 01-05-layout-structure]

# Tech tracking
tech-stack:
  added: [vercel-cli, vercel-platform]
  patterns: ["CI/CD via git push", "preview environments per branch"]

key-files:
  created:
    - vercel.json
    - .vercel/project.json
  modified:
    - app/globals.css

key-decisions:
  - "Vercel platform for deployment: Automatic deployments, edge functions, zero config"
  - "Deploy to iad1 region (US East): Lower latency for US audience"
  - "Manual GitHub integration: More control over deployment triggers"

patterns-established:
  - "Git push triggers automatic deployment to preview URL"
  - "Separate preview environments for testing before production"

# Metrics
duration: 21min
completed: 2026-01-22
---

# Phase 1 Plan 3: Connect to Vercel Summary

**Vercel deployment with automatic CI/CD pipeline - every git push deploys to preview URL at https://kai-portfolio-tan.vercel.app**

## Performance

- **Duration:** 21 min
- **Started:** 2026-01-22T21:19:00Z
- **Completed:** 2026-01-22T21:40:00Z
- **Tasks:** 3
- **Files modified:** 3

## Accomplishments
- Vercel CLI installed and authenticated
- Initial deployment to Vercel with preview URL
- GitHub integration configured for automatic deployments
- Production deployment verified and accessible
- Build error auto-fixed (border-border utility class)

## Task Commits

Each task was committed atomically:

1. **Task 1-2: Install CLI + Deploy to Vercel** - `2f3c741` (feat)
2. **Task 3: Verify deployment** - `a3ffd1f` (test)

**Plan metadata:** (this commit)

_Note: Tasks 1 and 2 were combined in single commit as CLI installation succeeded without auth gate and deployment followed immediately_

## Files Created/Modified
- `vercel.json` - Vercel deployment configuration with Next.js framework detection and iad1 region
- `app/globals.css` - Fixed border-border utility class bug that caused build error
- `.vercel/project.json` - Vercel project metadata (gitignored)
- `.vercel/.gitignore` - Excludes Vercel metadata from git

## Decisions Made

**1. Manual GitHub integration instead of CLI-triggered connection**
- Rationale: Vercel dashboard GitHub integration provides better visibility into deployment status and more control over branch deployment settings
- Impact: Required human-action checkpoint for GitHub connection setup

**2. Deploy to iad1 region (US East - Washington, D.C.)**
- Rationale: Target audience primarily in US/Europe, iad1 provides lower latency than default regions
- Configuration: Set in vercel.json `regions: ["iad1"]`

**3. No .env.local file created**
- Rationale: No environment variables needed for current setup; will add when needed for Vercel Analytics/Speed Insights API keys
- Impact: Skipped .env.local creation from plan (not needed yet)

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Fixed border-border utility class causing build error**
- **Found during:** Task 2 (Deploy to Vercel)
- **Issue:** Build failed with error "The `border-border` class does not exist" - duplicate "border" in Tailwind utility class
- **Fix:** Changed `border-border` to `border` in `app/globals.css` @layer base section
- **Files modified:** app/globals.css
- **Verification:** Build passed on Vercel, preview URL accessible
- **Committed in:** 2f3c741 (Task 1-2 commit)

**2. [Rule 4 - Architectural] GitHub integration required manual setup**
- **Found during:** Task 2 (Deploy to Vercel)
- **Issue:** Vercel CLI deployed to preview URL but GitHub integration required manual dashboard configuration
- **Decision:** Paused at checkpoint for user to configure GitHub integration in Vercel dashboard
- **Resolution:** User completed GitHub connection, enabling automatic deployments
- **Impact:** Future git pushes now trigger automatic deployments

---

**Total deviations:** 2 (1 bug fix, 1 architectural configuration)
**Impact on plan:** Bug fix essential for build success. GitHub integration setup was expected as part of deployment flow. No scope creep.

## Issues Encountered

**Build Error on Initial Deployment:**
- Error: "The `border-border` class does not exist"
- Root cause: Typo in `app/globals.css` - duplicate "border" in utility class
- Resolution: Fixed inline as Rule 1 deviation (bug fix)
- Prevention: Auto-fixed immediately to unblock deployment

## User Setup Required

**GitHub Integration:**
- Connected GitHub repository to Vercel project in dashboard
- Enabled automatic deployments on git push
- Verification: Test commit triggered automatic deployment successfully

## Authentication Gates

**None** - Vercel CLI authentication (`vercel login`) succeeded without requiring checkpoint pause.

## Next Phase Readiness

**Ready for Wave 3 (Layout Structure + Performance Monitoring):**
- Deployment pipeline operational
- Preview URL accessible for testing
- Ready to integrate Vercel Analytics and Speed Insights in next plan (01-04)
- Production URL established for Core Web Vitals monitoring

**No blockers** - Can proceed with performance monitoring integration (01-04) and layout structure (01-05).

---
*Phase: 01-foundation-performance-infrastructure*
*Completed: 2026-01-22*
