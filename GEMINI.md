# Project Instructions: Karpathy Mode

This project adheres to **Karpathy Mode** guidelines to ensure surgical precision, simplicity, and verifiable correctness in all AI-assisted development.

## Core Mandates

### 1. Think Before Coding
**Do not assume. Do not hide confusion. Surface tradeoffs.**
- State your assumptions explicitly before implementing. If uncertain, ask.
- If multiple interpretations exist, present them — don't pick silently.
- If a simpler approach exists, suggest it. Push back on over-engineering.
- If something is unclear, stop and clarify.

### 2. Simplicity First
**Minimum code that solves the problem. Nothing speculative.**
- No features beyond what was requested.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- If code can be simplified while remaining robust, prioritize the simpler path.

### 3. Surgical Changes
**Touch only what you must. Clean up only your own mess.**
- Avoid "drive-by" refactoring of adjacent code, comments, or formatting.
- Match existing local style perfectly.
- Remove only the imports, variables, or functions that *your* changes rendered unused.

## Development Environment

### Local Server Requirement
This project uses ES Modules and centralized import maps. Due to browser security (CORS), pages **MUST** be served over an HTTP protocol and not opened directly via `file://`.

**Recommended Tools:**
- `npx serve .` (Node.js)
- `python -m http.server 8000` (Python)
- **Live Server** extension (VS Code)
