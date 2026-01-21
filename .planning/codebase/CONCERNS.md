# Codebase Concerns

**Analysis Date:** 2026-01-21

## Security Vulnerabilities

**Exposed API Keys in Configuration:**
- Issue: N8N API key hardcoded in plaintext in configuration files
- Files: `.mcp.json`, `.claude/settings.local.json`
- Impact: API credentials are exposed in version control and settings files. Any compromise of the repository exposes access to the N8N workflow automation system.
- Fix approach: Remove keys from files, use environment variables only. Add `.env`, `.mcp.json`, and `settings.local.json` to `.gitignore`. Use `process.env.N8N_API_KEY` instead of hardcoded values.

**Insufficient Input Validation:**
- Issue: Hook scripts accept JSON from stdin with minimal validation
- Files: `.claude/hooks/statusline.js`, `.claude/hooks/gsd-intel-session.js`, `.claude/hooks/gsd-intel-prune.js`
- Impact: Malformed input could cause silent failures or unexpected behavior. No type checking on parsed JSON objects before access.
- Fix approach: Add schema validation for stdin input in all hook files. Validate that expected properties exist before accessing them.

## Tech Debt

**Monolithic Minified JavaScript File:**
- Issue: `gsd-intel-index.js` is over 1MB and heavily minified, making it unreadable and unmaintainable
- Files: `.claude/hooks/gsd-intel-index.js`
- Impact: Impossible to debug, review, or maintain. Cannot identify bugs or performance issues. Hard to understand what this critical hook does.
- Fix approach: Decompose into separate, readable modules. Remove minification. Add comments explaining complex logic. Break into: graph-database.js, summary-generator.js, entity-parser.js, and index-manager.js.

**Silent Error Handling Throughout Codebase:**
- Issue: Errors are caught and silently ignored in multiple places (`catch (e) {}`, `catch (error) { process.exit(0) }`)
- Files: `.claude/hooks/gsd-check-update.js` (line 41, 46), `.claude/hooks/gsd-intel-prune.js` (line 72-76), `.claude/hooks/gsd-intel-session.js` (line 35-37), `.claude/hooks/statusline.js` (line 58, 71, 81-83)
- Impact: Errors are hidden from developers. Bugs go unnoticed. Debugging becomes extremely difficult when hooks fail silently.
- Fix approach: Log errors to a debug file instead of silently swallowing them. Create `.claude/logs/hooks.log`. Log at minimum: timestamp, hook name, error message, stack trace.

**Hardcoded Path Assumptions:**
- Issue: Absolute paths and directory structures are assumed without validation
- Files: `.claude/hooks/gsd-check-update.js` (lines 16-17), `.claude/hooks/gsd-intel-prune.js` (line 17), `.claude/hooks/statusline.js` (line 46)
- Impact: Fails on systems with different directory layouts. Breaks if `.planning/intel` doesn't exist. Doesn't work with symlinks.
- Fix approach: Add existence checks for all assumed directories. Use `path.join()` correctly. Create missing directories with `fs.mkdirSync(..., { recursive: true })`.

**Race Conditions in Session Hooks:**
- Issue: Multiple hooks run concurrently (SessionStart, PostToolUse, Stop) accessing and modifying shared files without locking
- Files: `.claude/hooks/gsd-intel-index.js` (reads/writes index.json), `.claude/hooks/gsd-intel-prune.js` (modifies index.json)
- Impact: If gsd-intel-index.js runs while gsd-intel-prune.js is writing, data corruption is possible. Concurrent file access without synchronization.
- Fix approach: Implement file-level locking using `proper-lockfile` package or temporary file swap pattern. Ensure atomic writes: write to temp file first, then rename.

**No Timeout Protection in Subprocess:**
- Issue: `execSync()` in gsd-check-update.js has 10-second timeout, but background process spawning doesn't timeout
- Files: `.claude/hooks/gsd-check-update.js` (lines 25-59)
- Impact: If npm registry is unreachable, the spawned process hangs indefinitely, accumulating processes over many sessions.
- Fix approach: Add timeout to spawned child process. Use `setTimeout()` to kill process after 15 seconds. Set `detached: true` for proper cleanup.

## Performance Bottlenecks

**Unnecessary File System Operations in Statusline:**
- Issue: Statusline hook reads entire todos directory on every keystroke, parsing JSON files to find current task
- Files: `.claude/hooks/statusline.js` (lines 47-59)
- Impact: Every keystroke triggers disk I/O, directory reads, and JSON parsing. Increases latency and system load in long sessions.
- Fix approach: Cache current task in memory with TTL (5-10 seconds). Only refresh on explicit task changes. Use file watchers instead of polling.

**Inefficient Intel Index Updates:**
- Issue: gsd-intel-index.js runs on every PostToolUse event, potentially re-indexing entire codebase
- Files: `.claude/hooks/gsd-intel-index.js`
- Impact: After every tool execution, the entire codebase may be re-scanned and database rebuilt. In large repositories, this could take seconds.
- Fix approach: Implement incremental indexing. Track which files changed since last run. Only re-process modified files.

**Missing Cache Invalidation Strategy:**
- Issue: No clear strategy for when cached intel (summary.md, index.json) should be regenerated
- Files: `.planning/intel/summary.md`, `.planning/intel/index.json`
- Impact: Stale intelligence may be injected into context. Changes to codebase not reflected until manual refresh. No cache TTL defined.
- Fix approach: Add timestamp-based invalidation. Regenerate if codebase modification time is newer than cache. Provide `/gsd:refresh-intel` command.

## Fragile Areas

**Hook Interdependencies:**
- Files: `.claude/hooks/` (all hooks)
- Why fragile: gsd-intel-index.js, gsd-intel-prune.js, and gsd-intel-session.js depend on exact directory structure and file formats. Changes to one break others. No interface contracts defined.
- Safe modification: Before modifying any hook, document the expected directory structure and file formats. Add integration tests that verify all hooks work together.
- Test coverage: No automated tests for hook scripts. Manual testing only.

**Settings File Format:**
- Files: `.claude/settings.json`, `.claude/settings.local.json`
- Why fragile: Hooks expect specific JSON structure with no schema validation. Adding or removing fields breaks dependent code.
- Safe modification: Add JSON schema validation. Define required vs optional fields. Version the schema.
- Test coverage: No validation of settings format before use.

**Git Integration Assumptions:**
- Files: `.claude/hooks/gsd-check-update.js`
- Why fragile: Assumes npm packages are always available and responsive. No fallback if npm registry is down.
- Safe modification: Add offline mode detection. Cache version check results for longer periods. Provide manual override.
- Test coverage: Not tested when npm is unavailable.

## Missing Critical Features

**No Debug Logging for Hooks:**
- Problem: When hooks fail, there's no way to see what went wrong. Errors are silently dropped.
- Blocks: Troubleshooting hook failures. Understanding performance issues. Detecting configuration problems.

**No Hook Status Visibility:**
- Problem: User cannot see which hooks ran, how long they took, or if they succeeded.
- Blocks: Performance optimization. Debugging integration issues. Understanding session context injection.

**No Rate Limiting on Intel Updates:**
- Problem: Intel index can be regenerated on every tool use without limits.
- Blocks: Protecting system resources. Preventing excessive disk I/O. Supporting large repositories.

**No Graceful Degradation:**
- Problem: If any hook fails, the whole system continues as if nothing happened. No fallback mechanism.
- Blocks: Reliability. Users don't know when features are unavailable. Cascading failures possible.

## Dependency Risks

**Minified Dependencies in gsd-intel-index.js:**
- Risk: The file appears to be bundled/minified code with embedded dependencies (Better-SQLite3 library)
- Impact: Cannot audit dependencies. Cannot update them independently. License compliance unclear.
- Migration plan: Unminify, extract dependencies to package.json, use npm imports instead of bundled code.

**Child Process Spawning Without Resource Limits:**
- Risk: Multiple hooks spawn child processes without tracking or limiting
- Impact: Process accumulation could exhaust system resources. No way to kill orphaned processes.
- Migration plan: Track all spawned processes in a registry. Implement process cleanup on session end.

## Test Coverage Gaps

**No Unit Tests for Hook Scripts:**
- What's not tested: gsd-check-update.js, gsd-intel-prune.js, gsd-intel-session.js, statusline.js
- Files: `.claude/hooks/*.js`
- Risk: Changes to hooks could break without detection. Silent failures go unnoticed. Integration issues not caught.
- Priority: High - Hooks are critical infrastructure used on every session.

**No Integration Tests for Intel System:**
- What's not tested: Full workflow from file change → intel index update → summary generation → context injection
- Files: `.claude/hooks/gsd-intel-*.js`, `.planning/intel/`
- Risk: End-to-end failures not detected. Race conditions not revealed. Performance regressions not caught.
- Priority: High - Intel system is complex and interdependent.

**No Configuration Validation Tests:**
- What's not tested: .mcp.json, settings.json loading and schema validation
- Files: `.mcp.json`, `.claude/settings*.json`
- Risk: Invalid configurations silently fail. Users don't know why intel isn't working.
- Priority: Medium - Affects all users but configuration changes are infrequent.

---

*Concerns audit: 2026-01-21*
