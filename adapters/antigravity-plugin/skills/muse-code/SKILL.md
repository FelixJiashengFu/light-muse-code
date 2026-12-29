---
name: muse-code
description: Open the interactive Muse Code panel in Antigravity or inspect and drive the local Muse Code CLI session (start, status, send prompt, read transcript, interrupt, list native/saved sessions). Use only when the user explicitly asks to use, check, resume, or collaborate with Muse Code.
---

# Muse Code · Antigravity Plugin

Use the `light-muse-code_muse` MCP server only when the user asks to open, inspect, resume, or drive their local **Muse Code** CLI session.

## Available Tools

- **`open_muse_code`** — Opens the interactive Muse Code UI panel (side pane or full-page studio). Optional parameters: `workspace` (absolute path), `view` (`chat` | `records` | `native` | `settings` | `budget`), `draft` (pre-filled composer prompt).
- **`muse_open`** — Starts or reuses a local Muse Code session in the selected workspace (optional `workspace`, `model`, `effort`).
- **`muse_status`** — Read-only snapshot: switch, session ID, model/effort, workspace, active turn, context usage, spend ledger/cap/reserve/lock state, sandbox state, auth presence, CLI version, and pending approvals/questions.
- **`muse_prompt`** — Sends a task prompt to the active Muse Code session (`text`, optional `steer: true` to steer an in-progress turn).
- **`muse_read`** — Reads recent transcript items (`limit`, `kinds`, optional `waitMs` up to `30000` to wait until the turn finishes or awaits user action).
- **`muse_interrupt`** — Interrupts the currently running Muse Code turn.
- **`muse_sessions`** — Read-only search/listing of project native persistent Muse sessions (`scope: "native"`) or saved local copies (`scope: "saved"`).

## Security & Authority Boundaries

- **Approvals, user questions, spend cap changes/resets, API key changes, and unsandboxed mode remain strictly panel-only.** Never claim to have approved a command, answered a prompt, raised/reset the spending cap, or disabled the sandbox on the user's behalf.
- When `muse_status` or `muse_read` reports pending approvals/questions or a locked spending cap, instruct the user to handle them directly inside the Muse Code panel.
- Opening or starting Muse Code may invoke the user's local Muse CLI and incur usage against their configured cap (default `$10`). Only start or prompt a session when the user asked for it.
