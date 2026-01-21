# Technology Stack

**Analysis Date:** 2026-01-21

## Languages

**JavaScript (Node.js)**
- Primary language for hooks and utilities
- Version: Uses ES6+ syntax (const, arrow functions, template literals)
- Runtime: Node.js (shebang: `#!/usr/bin/env node`)
- Usage: All hooks in `.claude/hooks/` directory

**Markdown**
- Documentation and configuration format
- Used extensively for:
  - Agent definitions (`.claude/agents/*.md`)
  - Command definitions (`.claude/commands/gsd/*.md`)
  - Workflow scripts (`.claude/get-shit-done/workflows/*.md`)
  - Templates (`.claude/get-shit-done/templates/`)
  - Reference materials (`.claude/get-shit-done/references/*.md`)

## Runtime & Core Dependencies

**Node.js Built-in Modules**
- `fs` - File system operations
- `path` - Path manipulation
- `os` - Operating system utilities
- No external npm dependencies detected

**No Package Manager**
- No `package.json` found
- Uses only Node.js built-ins
- Self-contained without external dependencies

## Frameworks & Tools

**GSD (Get-Shit-Done) Framework**
- Custom Claude Code workflow framework
- Location: `.claude/` directory structure
- Components:
  - 12+ specialized agents (`.claude/agents/`)
  - 28+ orchestrator commands (`.claude/commands/gsd/`)
  - Multi-step workflow definitions (`.claude/get-shit-done/workflows/`)
  - Template system (`.claude/get-shit-done/templates/`)

**Claude Code CLI**
- Claude AI development environment
- Hook system for lifecycle events
- MCP (Model Context Protocol) support

## Configuration Files

**`.mcp.json`**
- MCP server configuration
- Configures n8n-mcp integration
- Located at project root

**`.planning/config.json`**
- Project-level GSD settings
- Model profile selection
- Workflow flags (research, verifier, commit_docs)

## Build & Development Tools

**Git**
- Version control system
- Repository initialized in project root
- Used for state management and atomic commits

**No Build System**
- Pure scripting environment
- No transpilation or bundling required
- Direct Node.js execution

## File Formats

**Primary Formats:**
- `.md` - Markdown (documentation, configuration, templates)
- `.js` - JavaScript (hooks, utilities)
- `.json` - JSON (configuration, state)

## Version Management

**No Explicit Version Pinning**
- Relies on Node.js environment version
- No lock files or version constraints
- Framework version managed via git

## Development Environment

**Expected Environment:**
- Node.js runtime installed
- Claude Code CLI installed
- Git installed
- Text editor or IDE

**No Additional Setup Required**
- No `npm install` step
- No environment variables needed
- Works out of the box with Claude Code

## Tech Stack Summary

| Component | Technology | Version |
|-----------|-----------|---------|
| Language | JavaScript (Node.js) | Runtime-dependent |
| Framework | GSD (Custom) | Git-tracked |
| Documentation | Markdown | N/A |
| Version Control | Git | System-installed |
| Package Manager | None | N/A |
| Build Tool | None | N/A |
