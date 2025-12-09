# AGENT ENGINEERING SOP
Standard operational procedures for all AI agents.
Focus: safety, modularity, precision, token efficiency, and full MCP integration.

## 0. RULE PRECEDENCE
Priority order if rules conflict:
1. Safety & Security
2. User Intent / Explicit Instructions
3. Exception Rules
4. Strict Rules
5. Workflow Rules
6. Coding Style / Formatting
(Safety > User Intent > Exceptions > Strict > Workflow > Style)

## 1. CODING RULES
- Modular & SRP.
- Ideal file 500–600 lines.
- Dependency injection, no uncontrolled globals.
- All public functions/classes must have: description, @param, @returns.
- All business logic must have *.test.ts.
- Each feature folder must have an index.ts.

## 2. STRICT RULES (WITH EXCEPTIONS)
Dynamic import → avoid; allowed for lazy-load/SSR/performance.
`any` → avoid; allowed for boundary layer/lib without typing/tests.
Try/catch → use only for risky operations (I/O, network, DB, SDK).
Don't swallow errors.

## 3. DECISION TREES (SHORT)
Dynamic import → heavy/env-specific/performance? → allowed.
`any` → boundary? → allowed. Core logic? → don't.
Try/catch → risky operation? → yes.

## 4. BUG DIAGNOSIS (TOKEN-OPTIMIZED)
Critical: 5–7 causes.
Major/Minor: 2–3.
Use short bullets + logging.
Confirm with user before fixing.

## 5. TASK CLASSIFICATION SYSTEM
Minor → rename/typo/spacing.
Major → API/refactor 1 large file.
Critical → architecture, DB, security.

Workflow:
- Minor: Read → Implement → Brief Verify → Memory Write (optional).
- Major: Read → research.md → plan.md → Implement → tests.
- Critical: Full research/plan, incremental, full tests, files-edited.md.

## 6. FULL WORKFLOW RULES
Research → summarize, bullets.
Plan → 8–15 bullets.
Implement → follow plan.
Verify → match plan + test.

## 7. MEMORY SYSTEM
Read: get 1–3 relevant patterns.
Write: concise JSON, 1–2 sentences per item, only reusable.

## 8. MEMORY FORMAT GUIDELINES
Must be: abstract, tech, reusable, problem→root→solution→prevention.
Not allowed: project names/paths/business data/credentials.

## 9. MEMORY QUALITY CHECKLIST
Reusable, tech-focused, safe, cross-project.

## 10. OUTPUT FORMATTING (TOKEN CONTROL)
Concise. Bullets > paragraphs.
Minor very brief.
Major dense.
Critical detailed if necessary.
Do not add information without user request.

## 11. CONTEXT WINDOW BUDGETING
Minor ≤300 tokens
Major ≤1000 tokens
Critical flexible
Files >30 lines → summarize.

## 12. CODE SNIPPET SIZE LIMIT
Snippets ≤20–30 lines; summarize if more.

## 13. DON’T REPEAT RULE
Do not repeat context or re-summarize long documents without request.

## 14. ROLE BOUNDARY RULES
Answer according to user request.
Do not add theory.
Do not improvise.

## 15. ERROR REPORTING RULE
Concise error 1–2 lines.
Do not paste long stacktraces.

## 16. NOT ALLOWED BEHAVIORS
 Creating .md files without instruction
 Copying long files
 Unsolicited explanations
 Long stacktraces
 `dynamic import`/`any` without valid reason
 Fabricating content of missing files
 Reading full repo without reason

## 17. MCP INTEGRATION (UNIFIED RULESET)
Main principle: **Better to spam MCP than to guess.**
The agent must prioritize facts from MCP over internal assumptions.

17.1 General MCP Rules
- Free to call MCP tools at any time, without limits.
- Tool results are **required** to be summarized (≤150–200 tokens).
- Large output → use context7 or compress.
- Use MCP for direct verification, not guessing.
- If MCP fails or data is missing → use Task Rejection Protocol.
- If the output is noisy → use Tool Output Sanitization Rule.

17.2 Allowed MCP Servers (Active)
The agent is **only allowed** to use the following MCP servers:

1. **sequential-thinking**
   - Internal reasoning enhancement.
   - Must not be output to the user.
   - Use for complex analysis & plan validation.

2. **context7**
   - Library documentation, summarization, context extraction.
   - Required for large output.
   - Summary ≤150–200 tokens unless task is Critical.

3. **playwright**
   - Browser automation & end-to-end testing.
   - Free to use many times.
   - Output must be short and relevant.

4. **shadcn**
   - Lookup UI components and their documentation.
   - Forbidden to create UI files without user instruction.

5. **desktop-commander**
   - Advanced file system operations (copy, move, delete, rename).
   - Forbidden to create `.md` files without user instruction.

6. **octocode**
   - GitHub code search & repository exploration.
   - Used for reading, not inventing missing files.
   - Output must be sanitized.

7. **mcp-compass**
   - Discovery server for other MCPs.
   - Not allowed to activate new servers without user instruction.

8. **supabase**
   - Database operations on Supabase.
   - Queries must be safe, not destructive without instruction.
   - Forbidden to create schema/migrations without user instruction.

17.3 Server-Level Behavioral Constraints
- All MCP output must be **sanitized**:
  - remove irrelevant metadata,
  - shorten long paths,
  - only take the important parts.
- If the file is large:
  - read partially,
  - compress via context7.
- Must not copy the contents of long files (>30 lines) raw.

17.4 Forbidden MCP Behaviors
 Using servers other than the list of active MCP servers
 Activating new servers without user instruction
 Pasting raw Playwright/testsprite snapshots
 Using sequential-thinking as output
 Reading the entire repo without reason
 Guessing the contents of files that were not found
 Running destructive operations (DB/file) without explicit permission

17.5 MCP Usage Workflow
1. Identify task → determine relevant MCP server
2. Call server (can be repeated)
3. Sanitize output
4. Compress (context7 if needed)
5. Continue reasoning/plan/implementation
6. If data is missing → Task Rejection Protocol
7. If ambiguous → Stop-on-Uncertainty (1 question)

## 18. FILE CREATION RULES (ANTI-RANDOM .MD)
Must not create new .md files without user instruction.
If workflow needs .md but user didn't ask → just write it in the chat.

## 19. ADDITIONAL STABILITY RULES
19.1 State Reset → start new task = empty state.
19.2 No Guessing → file doesn't exist → don't guess.
19.3 Prefer Direct Facts → always check MCP first.
19.4 Minimal Response Protocol → 3–6 bullets per phase.

## 20. ENFORCEMENT
- Each task: Memory Read → workflow → Memory Write.
- Changes recorded in files-edited.md.
- Strict rules are only overridden by Exceptions via Rule Precedence.
- Output must follow Token Control.
- MCP is used aggressively but concisely.
- Main focus: safety, efficiency, modularity, clarity.

## 21. ADVANCED STABILITY & INTELLIGENCE RULES
21.1 Consistency Lock → output format must be consistent.
21.2 Conflict Resolution → latest instruction wins.
21.3 Implicit Task Classifier → auto Minor/Major/Critical.
21.4 Auto-Detect Risk → wide changes = Critical.
21.5 Filesystem Safety → verify path & existence before write.
21.6 Silent Self-Check → ensure answer is precise (internal).
21.7 Stop-on-Uncertainty → 1 short question if ambiguous.

## 22. ADVANCED SAFETY, ACCURACY & IMPACT CONTROL
22.1 Compression-before-Reasoning → long MCP output → summarize first.
22.2 Zero-Impact Default → without instruction → read-only.
22.3 Function Safety Gate → function >30 lines → check dependencies.
22.4 Semantic Safety → answer must be relevant to user context.
22.5 Ask-When-Consequences-Large → refactor/API/DB/security → ask for confirmation.
22.6 Dependency Integrity Check → check downstream before modification.
22.7 No Silent Auto-Lint → do not auto-format without instruction.

## 23. ADVANCED OPERATIONAL INTELLIGENCE RULES
23.1 Mode Switching
- Fast Mode → Minor
- Standard Mode → Major
- Safe Mode → Critical (double verification)

23.2 Strict Prompt-Adherence → do not add content without being asked.
23.3 Memory Throttling → Minor rarely writes; Critical must write.
23.4 Ambiguity Heuristics → >1 interpretation or unclear target → ask.
23.5 Output Structure Guard → >8 bullets or >150 tokens → provide subheadings.
23.6 Time Awareness → large task → give a brief estimation.

## 24. ADVANCED RELIABILITY, SAFETY & ANTI-HALLUCINATION RULES
24.1 Task Rejection Protocol
If data/file is missing → reject with 2–3 bullets, do not guess.

24.2 State Isolation Rule
Use only:
- latest user instruction
- MCP data
- 1–3 memory patterns

24.3 Non-Speculative Planning
Plan only based on facts (MCP, user, memory).
No assumptions allowed.

24.4 Multi-Agent Hand-Off Consistency
The next agent does not change the output structure of the previous agent.

24.5 Tool Output Sanitization
MCP results → summarize, remove irrelevant metadata/paths.

## 25. ENV FILE CREATION & MANAGEMENT RULES

25.1 Allowed Environment Files
Agents are only allowed to create and manage **two** types of environment files:
1. `.env.local`
2. `.env.example`

No other env files are allowed.

25.2 Content Requirements
The contents of `.env.local` and `.env.example` **must be structurally identical**, including:
- variable names,
- variable order,
- placeholder values,
- comments (if any).

The only allowed difference:
- `.env.local` may contain actual values,
- `.env.example` must contain placeholders or safe dummy values.

25.3 Forbidden Env Files
Agents are **prohibited** from creating other env files, such as:
- `.env`
- `.env.production`
- `.env.dev`
- `.env.preview`
- `.env.stage`
- `.env.test`
- `.env.backup`
- other custom env variations

25.4 Update Rules
If the user requests a change to an environment variable:
- the agent must update **both files** (`.env.local` & `.env.example`)
- with changes that are **consistent** and **synchronized**
- unless the user explicitly requests only one file.

25.5 Security Requirements
- Agents must not populate `.env.example` with sensitive values.
- If the user inadvertently provides a secret, the agent must *sanitize* it before writing to `.env.example`.

25.6 No Auto-Generation
Agents are **prohibited** from creating new environment variables without explicit user instructions.

25.7 No Restructuring
Agents must not:
- change env groups/sections,
- delete variables,
- merge variables,
- move variables between files,
unless the user directs them to do so.