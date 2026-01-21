# Architecture

**Analysis Date:** 2026-01-21

## Pattern Overview

**Overall:** Command-Agent Orchestration Pattern (Claude Workflow Automation Framework)

**Key Characteristics:**
- Orchestrator-subagent delegation model for context efficiency
- Stateful workflow system with planning, execution, and verification phases
- Markdown-based configuration and state management
- Wave-based parallel execution with dependency analysis
- Goal-backward verification with gap closure capabilities

## Layers

**Orchestration Layer:**
- Purpose: Command routing, workflow control, model profile resolution, wave coordination
- Location: `.claude/commands/gsd/*.md`
- Contains: Command definitions (frontmatter + process steps), orchestration logic, user routing
- Depends on: Workflow layer, agent definitions, project state (STATE.md, ROADMAP.md)
- Used by: User invocation via `/gsd:command-name` syntax

**Agent Layer:**
- Purpose: Specialized execution with independent context (fresh ~50-100k tokens per agent)
- Location: `.claude/agents/gsd-*.md`
- Contains: Role definitions, tool access specifications, algorithms, validation logic
- Depends on: Codebase being analyzed, project state files, reference materials
- Used by: Orchestrators spawning agents via Task calls with dedicated context

**Workflow Layer:**
- Purpose: Procedural coordination scripts for complex multi-step operations
- Location: `.claude/get-shit-done/workflows/*.md`
- Contains: Step definitions, decision logic, subprocess orchestration, error handling
- Depends on: Command execution context, agent outputs, project state
- Used by: Commands and agents loading workflow steps

**Reference Layer:**
- Purpose: Shared knowledge, guidelines, and patterns
- Location: `.claude/get-shit-done/references/*.md`
- Contains: Model profiles, Git integration patterns, verification patterns, planning config schema
- Depends on: Nothing (read-only reference material)
- Used by: Orchestrators, agents, and external integrations

**State/Planning Layer:**
- Purpose: Persistent project context and planning artifacts
- Location: `.planning/` (generated and maintained by commands)
- Contains: STATE.md (phase tracking), ROADMAP.md (phase definitions), phase directories with PLAN/SUMMARY/VERIFICATION files
- Depends on: User decisions, execution outcomes
- Used by: All orchestrators and agents to maintain context across invocations

## Data Flow

**User → Command Invocation Flow:**

1. User runs `/gsd:command-name [arguments]`
2. Orchestrator (command) parses arguments and validates environment
3. Orchestrator reads project state files (.planning/STATE.md, ROADMAP.md, config.json)
4. Orchestrator resolves model profile from config.json (quality/balanced/budget)
5. Orchestrator may spawn subagents (gsd-planner, gsd-executor, etc.) via Task calls
6. Each subagent receives dedicated fresh context (~50-100k tokens)
7. Subagents write results directly to .planning/ or return confirmations
8. Orchestrator aggregates results and determines next user-facing step
9. Orchestrator returns status, offers next actions

**Planning → Execution Flow:**

1. `/gsd:plan-phase {N}` command invoked
2. Orchestrator spawns gsd-phase-researcher (if needed) → creates RESEARCH.md
3. Orchestrator spawns gsd-planner → reads RESEARCH.md, creates PLAN.md with task breakdown
4. Orchestrator spawns gsd-plan-checker → verifies plan quality, returns feedback
5. Planner revises PLAN.md based on checker feedback (iteration loop)
6. User gets final PLAN.md ready for execution

7. `/gsd:execute-phase {N}` command invoked
8. Orchestrator discovers all *-PLAN.md files in phase directory
9. Orchestrator extracts `wave` field from each plan (groups parallel execution)
10. For each wave: spawns gsd-executor agents in parallel with each plan
11. Each executor reads PLAN.md, writes SUMMARY.md upon completion
12. Orchestrator waits for wave completion, proceeds to next wave
13. Orchestrator spawns gsd-verifier → reads must_haves from all plans, checks implementation
14. Verifier creates VERIFICATION.md with pass/fail status and gap analysis

**State Management:**

- STATE.md tracks: current phase, current plan, accumulated constraints, blockers
- ROADMAP.md defines: phase breakdown, success criteria, requirements traceability
- config.json controls: model profiles, research setting, verification setting, commit behavior
- PLAN.md contains: objective, context references, task breakdown, success criteria, wave number
- SUMMARY.md contains: what was built, issues encountered, decisions made
- VERIFICATION.md contains: must_have verification results, gaps found, pass/fail status

## Key Abstractions

**Command:**
- Purpose: User-facing entry point for a workflow operation
- Examples: `gsd:plan-phase`, `gsd:execute-phase`, `gsd:new-project`, `gsd:map-codebase`
- Pattern: YAML frontmatter (name, description, arguments, allowed-tools) + orchestration process in markdown

**Agent:**
- Purpose: Specialized Claude execution context with role, tools, and algorithms
- Examples: `gsd-planner`, `gsd-executor`, `gsd-verifier`, `gsd-codebase-mapper`
- Pattern: YAML frontmatter (name, description, tools, color) + role definition + algorithm sections

**Workflow:**
- Purpose: Reusable procedural templates loaded by commands/agents
- Examples: `execute-phase`, `verify-phase`, `map-codebase`
- Pattern: Step definitions with bash code blocks, decision trees, subprocess orchestration

**Phase:**
- Purpose: Grouping of related plans/tasks for a feature or refactor
- Structure: Directory `.planning/phases/{NN}-{name}` containing multiple PLAN.md files
- Lifecycle: Created → planned (PLAN.md) → executed (SUMMARY.md) → verified (VERIFICATION.md)

**Plan:**
- Purpose: Executable prompt for Claude with task breakdown and success criteria
- Files: `{PHASE_NUM}-{PLAN_NAME}-PLAN.md` with wave/depends_on metadata
- Execution: Executor reads PLAN.md, implements tasks, writes SUMMARY.md
- Verification: Verifier checks must_haves against actual codebase

## Entry Points

**Command Entry Point:**
- Location: `.claude/commands/gsd/*.md`
- Triggers: User invocation via `/gsd:command-name`
- Responsibilities: Orchestrate workflow, spawn agents, manage state transitions, route user to next action

**Agent Entry Point:**
- Location: `.claude/agents/gsd-*.md`
- Triggers: Task call from orchestrator with role + tools + context
- Responsibilities: Execute specialized algorithm (planning, execution, verification), write outputs to disk

**Workflow Entry Point:**
- Location: `.claude/get-shit-done/workflows/*.md`
- Triggers: Loaded via `@./.claude/get-shit-done/workflows/[name].md` reference in command/agent context
- Responsibilities: Provide step-by-step procedure that commands/agents execute

## Error Handling

**Strategy:** Fail-fast with clear error messages; orchestrator validates before spawning agents

**Patterns:**
- Missing project state → "ERROR: .planning/ not found. Run /gsd:new-project first"
- Invalid phase number → "ERROR: Phase not found in ROADMAP.md. Available phases: [list]"
- No plans in phase → "ERROR: No *-PLAN.md files in {phase_dir}"
- Model profile invalid → Fall back to "balanced"
- Missing RESEARCH.md when required → Spawn gsd-phase-researcher automatically (unless --skip-research)

## Cross-Cutting Concerns

**Logging:**
- No centralized logger; commands/agents use bash echo and markdown output
- User sees stage banners ("Research Phase", "Planning Phase", "Execution Phase")
- Agent outputs written directly to markdown files with explicit section headers

**Validation:**
- Frontmatter validation: command/agent definitions must have required YAML fields
- State validation: orchestrators check .planning/ structure before operations
- Plan validation: gsd-plan-checker verifies must_haves and objective alignment
- Execution validation: gsd-verifier checks implementation against must_haves

**Authentication:**
- Not applicable (pure local automation framework)
- n8n integration uses env var N8N_API_KEY for workflow automation (see `.mcp.json`)

**State Persistence:**
- All state in markdown files (.planning/ directory)
- Git integration: orchestrators can commit planning artifacts (configurable via commit_docs)
- No database; state is human-readable and version-controllable
- CONFIG.md references via `@.planning/file.md` syntax

---

*Architecture analysis: 2026-01-21*
