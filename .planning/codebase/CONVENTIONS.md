# Coding Conventions

**Analysis Date:** 2026-01-21

## Naming Patterns

**Files:**
- Kebab-case with descriptive prefixes: `gsd-check-update.js`, `gsd-intel-index.js`, `statusline.js`
- Prefix pattern indicates purpose: `gsd-*` for GSD-specific hooks, `statusline` for display hooks
- Shebang required for executable scripts: `#!/usr/bin/env node`

**Functions:**
- camelCase for function names: `pruneIndex()`, `checkProjectDirectory()`
- Named functions preferred over anonymous where meaningful
- Functions grouped by concern within single file

**Variables:**
- camelCase for all variable names: `homeDir`, `cacheFile`, `indexPath`, `filePaths`
- `const` preferred for immutable references
- Descriptive names that indicate purpose: `projectVersionFile`, `cacheDir`

**Types:**
- Object properties use camelCase: `update_available`, `install`, `latest`, `checked`
- JSON payloads use snake_case: `update_available`, `session_id`, `display_name`
- Environment data preserved as-is from process/system

## Code Style

**Formatting:**
- No linting or formatting tool detected
- Manual formatting conventions observed:
  - 2-space indentation throughout
  - Opening braces on same line: `if (condition) {`
  - Comments aligned with code
  - ANSI escape codes for terminal color output preserved exactly as-is

**Linting:**
- No ESLint or similar detected
- Code relies on developer discipline for consistency

**Notable Style Choices:**
- No semicolons strictly enforced but semicolons consistently present
- Template literals preferred for string interpolation: `` `${variable}` ``
- `require()` used exclusively (CommonJS, no ES modules)

## Import Organization

**Order:**
1. Standard library imports: `fs`, `path`, `os`, `child_process`
2. No third-party dependencies used in hooks

**Pattern:**
```javascript
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn } = require('child_process');
```

**Destructuring:**
Used for selective imports: `const { spawn } = require('child_process')`

**Path Aliases:**
- No aliases used
- Absolute path construction via `path.join()`: `path.join(homeDir, '.claude', 'cache')`

## Error Handling

**Patterns:**

**Silent Failure (Defensive):**
```javascript
try {
  // operation
} catch (e) {
  // empty catch block - intentional silent failure
}
```
Used in `gsd-check-update.js`, `statusline.js`, `gsd-intel-session.js` where operations must not block main process.

**Logged Failure:**
```javascript
try {
  // operation
} catch (error) {
  // exit cleanly
  process.exit(0);
}
```
Used in hooks where cleanup is critical (`gsd-intel-prune.js`).

**Guarded Operations:**
```javascript
if (!fs.existsSync(cacheDir)) {
  fs.mkdirSync(cacheDir, { recursive: true });
}
```
Check existence before operations on filesystem.

**Philosophy:**
- Hooks prioritize not blocking Claude over error reporting
- Errors logged locally but never to stdout (which is consumed)
- Non-critical paths use silent catches

## Logging

**Framework:** Node.js `process.stdout` / `process.stderr` only

**Patterns:**

**Status Output:**
```javascript
process.stdout.write(`${gsdUpdate}\x1b[2m${model}\x1b[0m │ \x1b[1m${task}\x1b[0m │ \x1b[2m${dirname}\x1b[0m${ctx}`);
```
- Direct write to stdout for statusline (see `statusline.js`, `gsd-statusline.js`)
- ANSI escape codes for color/formatting
- No newlines in statusline output

**Context Injection:**
```javascript
process.stdout.write(`<codebase-intelligence>\n${summary}\n</codebase-intelligence>`);
```
- XML-like wrapper for special content (see `gsd-intel-session.js`)

**No Console Logging:**
- Hooks avoid `console.log()` - output reserved for structured data
- Errors silently swallowed in defensive blocks

## Comments

**When to Comment:**
- File header: Purpose and high-level behavior
- Non-obvious logic: Why a decision was made
- Tricky conditions: What invariant is being checked
- Operations with side effects: What the side effect does

**Style:**
```javascript
// Single line comments for explanations
// Can span multiple lines for detailed rationale
```

**Examples from codebase:**
- `// Check for GSD updates in background, write result to cache` (purpose)
- `// Only inject on startup or resume` (condition explanation)
- `// VERSION file locations (check project first, then global)` (order matters)
- `// Ensure cache directory exists` (side effect)

**JSDoc/TSDoc:**
- Not used in this codebase (Node.js scripts, not library code)
- Comments are inline, task-focused

## Function Design

**Size:**
- Small focused functions: `pruneIndex()` is ~45 lines including comments
- Single responsibility: One purpose per function
- Preference for procedural structure over classes

**Parameters:**
- Minimal parameters, rely on closure scope for environment
- No default parameters observed
- No destructuring in parameters

**Return Values:**
- Explicit returns for operations that need results: `return { pruned: deleted.length, total: filePaths.length };`
- Process exit codes for scripts: `process.exit(0)` for success
- Hooks designed for side effects (file reads/writes), return values less critical

**Error Handling:**
- Functions don't throw; they catch and handle internally
- Graceful degradation: missing files return empty data
- Never raise exceptions from hooks

## Module Design

**Exports:**
- Hooks don't export; they execute directly
- `#!/usr/bin/env node` shebang indicates executable scripts
- Each hook file is standalone, no module imports between hooks

**stdin/stdout Patterns:**
Used consistently for hook data flow:
```javascript
let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => input += chunk);
process.stdin.on('end', () => {
  try {
    const data = JSON.parse(input);
    // Process data
    process.exit(0);
  } catch (error) {
    process.exit(0);
  }
});
```
See `gsd-intel-session.js`, `statusline.js`, `gsd-intel-prune.js`.

**File Organization:**
- One logical unit per file (one hook = one file)
- Related files share naming prefix: `gsd-*` hooks
- Clear separation of concerns

## Platform Considerations

**Windows Compatibility:**
- `windowsHide: true` in spawn options to prevent console flashing
- `path.join()` used instead of string concatenation for path safety
- ANSI escape codes used directly in output (Windows 10+ Terminal supports)

**Cross-platform:**
- Node.js built-in APIs only
- `os.homedir()` for platform-safe home directory
- `process.cwd()` for current working directory

---

*Convention analysis: 2026-01-21*
