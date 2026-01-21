# External Integrations

**Analysis Date:** 2026-01-21

## MCP (Model Context Protocol) Servers

**n8n-mcp**
- **Purpose:** Integration with n8n workflow automation platform
- **Configuration:** `.mcp.json` at project root
- **Type:** External service integration via MCP
- **Status:** Configured but usage depends on runtime

## Claude API

**Anthropic Claude**
- **Purpose:** AI model powering the framework
- **Integration:** Via Claude Code CLI
- **Model Support:**
  - Opus (high quality)
  - Sonnet (balanced)
  - Haiku (fast/budget)
- **Configuration:** `.planning/config.json` (`model_profile` setting)

## Git Integration

**Version Control System**
- **Purpose:** State management, atomic commits, planning doc tracking
- **Integration:** Native via command line
- **Usage:**
  - Commit planning artifacts (`.planning/` directory)
  - Atomic commits per task
  - Branch management for phases
- **Configuration:** `.planning/config.json` (`commit_docs` flag)

## File System

**Local File System**
- **Purpose:** State persistence, document generation, codebase analysis
- **Integration:** Node.js `fs` module
- **Directories:**
  - `.planning/` - Generated project state
  - `.planning/codebase/` - Codebase analysis documents
  - `.planning/intel/` - Research and intelligence
  - `.planning/phases/` - Phase execution artifacts
  - `.claude/` - Framework definitions

## No Database

- No database connections detected
- State managed via file system (JSON, Markdown)
- No ORM or query layer

## No External APIs

- No HTTP client libraries
- No API keys or secrets management
- No third-party service integrations (beyond MCP)

## No Authentication Providers

- No OAuth integrations
- No authentication system
- Framework operates locally

## No Message Queues

- No message broker integrations
- No pub/sub systems
- Synchronous execution model

## No Cloud Services

- No AWS/GCP/Azure integrations
- No cloud storage
- Purely local execution environment

## Integration Summary

| Service | Type | Purpose | Configuration |
|---------|------|---------|---------------|
| n8n | MCP Server | Workflow automation | `.mcp.json` |
| Claude API | AI Model | Code generation | Claude Code CLI |
| Git | VCS | State management | Native |
| File System | Storage | State persistence | Native |

## Integration Patterns

**MCP Pattern:**
- Server definitions in `.mcp.json`
- Tools accessible via MCP protocol
- Optional integration (not required for core functionality)

**Git Pattern:**
- Atomic commits per planning stage
- Optional tracking (controlled by `commit_docs` flag)
- Used for state persistence and history

**File System Pattern:**
- JSON for structured data (`.planning/config.json`, `.planning/STATE.md`)
- Markdown for documentation (templates, codebase analysis)
- No external database required

## Notes

- **Self-Contained:** Framework operates without required external services
- **Optional Integrations:** MCP and Git are optional enhancements
- **Local-First:** All state managed on local file system
- **No Secrets:** No API keys or credentials required
