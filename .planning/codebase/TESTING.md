# Testing Patterns

**Analysis Date:** 2026-01-21

## Test Framework

**Status:** Not detected

- No test framework configured (Jest, Vitest, Mocha, etc.)
- No test files found in codebase
- No test configuration files present

**Why No Tests:**
This codebase consists of Claude Code hook scripts that:
- Integrate with Claude's environment hooks (SessionStart, PostToolUse, Stop)
- Perform simple I/O operations (file reads, JSON parsing, writes)
- Are tightly coupled to Claude Code's execution model
- Would require mocking Claude's internal state and processes

**Run Commands:**
```bash
# No test suite available
# Manual verification required
```

## Hook Testing Approach

**Manual Verification Pattern:**

Since these are integration hooks with Claude Code, testing approach:

1. **Unit-like Testing:**
   - Test individual helper functions in isolation
   - `pruneIndex()` in `gsd-intel-prune.js` could be extracted and tested
   - Version file reading logic in `gsd-check-update.js`

2. **Integration Testing:**
   - Would require Claude Code to actually invoke the hooks
   - Run hooks manually with test data via stdin
   - Verify output to stdout/stderr
   - Check side effects (files created/modified)

3. **Mocking Strategy (if tests were written):**
   - Mock `fs` module for filesystem operations
   - Mock `process` for environment data
   - Mock `child_process.spawn` for subprocess calls
   - Supply test JSON via stdin simulation

## File Organization

**Test File Convention:**
- Not applicable - no tests exist

**Expected Pattern (if tests were added):**
```
.claude/
├── hooks/
│   ├── gsd-intel-prune.js
│   └── gsd-intel-prune.test.js    (if tests existed)
├── __tests__/
│   └── hooks.test.js               (alternative structure)
```

**Naming Convention (if tests existed):**
- `*.test.js` or `*.spec.js` colocated with source
- Test files for hooks explicitly mark hook name

## Error Handling in Hooks

**Defensive Pattern Used:**

```javascript
// From gsd-check-update.js - silent catch
try {
  // operation that might fail
} catch (e) {}
```

**Why No Error Thrown:**
- Hooks must never block Claude Code
- Silent failures preferred to error output
- Each hook isolated - failure doesn't cascade

**What Would Be Tested (if tests existed):**
- Catching filesystem errors gracefully
- Invalid JSON parsing doesn't crash hook
- Missing environment variables handled
- File operations on non-existent paths

## Test Data & Fixtures

**Current Approach:**
- No fixtures or test data files
- Hooks operate on actual filesystem and environment
- stdin data passed as JSON strings

**Example stdin Input (if testing manually):**

```json
{
  "model": {
    "display_name": "Claude Opus"
  },
  "workspace": {
    "current_dir": "/path/to/project"
  },
  "session_id": "session-123",
  "context_window": {
    "remaining_percentage": 45
  }
}
```

**Example stdin for hooks that inject context:**

```json
{
  "source": "startup"
}
```

## Critical Paths Not Covered

**High Risk (if bugs occur):**

**1. File System Operations in `gsd-intel-prune.js`:**
```javascript
// Lines 40-49 - deleting index entries
const deleted = filePaths.filter(filePath => !fs.existsSync(filePath));
for (const filePath of deleted) {
  delete index.files[filePath];
}
```
- Risk: Corrupting index.json if write fails mid-operation
- No atomic writes or backups
- Could lose intel data on crash

**2. Subprocess Spawn in `gsd-check-update.js`:**
```javascript
// Lines 25-59 - spawning background process
const child = spawn(process.execPath, ['-e', `...`], {
  stdio: 'ignore',
  windowsHide: true
});
child.unref();
```
- Risk: Zombie processes if spawn fails
- No timeout on version check
- NPM network call could hang

**3. JSON Parsing in Multiple Hooks:**
```javascript
// From statusline.js - line 55
const todos = JSON.parse(fs.readFileSync(path.join(todosDir, files[0].name), 'utf8'));
```
- Risk: Invalid JSON silently caught but task data lost
- No schema validation
- Could mask data corruption

**4. stdin Stream Handling:**
```javascript
// Pattern in all hooks
process.stdin.on('end', () => {
  try {
    const data = JSON.parse(input);
    // process data
  } catch (error) {
    process.exit(0);
  }
});
```
- Risk: Partial stdin data if connection closes early
- No timeout on stream wait
- Swallowed parse errors

## Testing Recommendations

**If Tests Were to Be Added:**

1. **Extract pure functions:**
   - Move `pruneIndex()` from hook context
   - Extract version file reading logic
   - Make path construction testable

2. **Create test harness:**
   - stdin simulation wrapper
   - Mock fs/process modules
   - Capture stdout/stderr output

3. **Test categories:**
   - **Happy path:** Normal inputs produce expected output
   - **Invalid data:** Malformed JSON, missing files
   - **Error conditions:** File permission errors, disk full
   - **Edge cases:** Empty inputs, very large files

4. **Integration points to test:**
   - Hook responds correctly to Claude Code environment
   - Files are read and written to correct paths
   - Output format matches expected schema

## Manual Testing Process

**For developers adding/modifying hooks:**

1. **Test stdin handling:**
   ```bash
   echo '{"source":"startup"}' | node .claude/hooks/gsd-intel-session.js
   ```

2. **Test with real data:**
   ```bash
   echo '{"model":{"display_name":"Claude"},"workspace":{"current_dir":"/path"},"session_id":"test"}' | node .claude/hooks/statusline.js
   ```

3. **Test filesystem operations:**
   ```bash
   # Create test intel directory
   mkdir -p .planning/intel
   echo '{"files":{"/path/to/missing.txt":{}}}' > .planning/intel/index.json

   # Run prune hook
   echo '{}' | node .claude/hooks/gsd-intel-prune.js

   # Verify index.json updated
   cat .planning/intel/index.json
   ```

4. **Verify no errors:**
   - Hooks should exit 0 even with bad input
   - No error output to stdout (pollutes Claude Code data)
   - Check stderr for actual errors (if any)

---

*Testing analysis: 2026-01-21*
