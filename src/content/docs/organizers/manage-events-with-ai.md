---
title: "Can I manage my club and events with an AI assistant?"
description: "Yes. Brevly is built agent-first. If you use AI assistants like Claude Desktop, Claude Code, Gemini CLI, or custom autonomous agents, you can give them access to manage your club data, create events, set up tracks and checkpoint controls, and handle rider registrations."
---

## Can an AI assistant help me manage my club and brevets?

Yes. Brevly is built agent-first. If you use AI assistants like Claude Desktop, Claude Code, Gemini CLI, or custom autonomous agents, you can give them access to manage your club data, create events, set up tracks and checkpoint controls, and handle rider registrations.

## How does my AI assistant connect to Brevly?

There are two primary ways:

1. **Model Context Protocol (MCP):** Run `brevly mcp` as a stdio server in your AI tool configuration (e.g. Claude Desktop, Claude Code, or Gemini CLI). Brevly exposes curated, high-level tools designed to keep context sizes low while covering the full Director surface.
2. **Command Line & Skills:** In shell-based agent workflows, install Brevly's portable agent skills via `npx skills add brevlylabs/brevly` or let your agent execute the `brevly` binary with `--json` and `BREVLY_TOKEN`.

## What can my AI assistant do?

Your assistant can perform all Director operations supported by the platform:
- **Club onboarding:** Register ACP club codes, update descriptions, and manage club handles.
- **2027 calendar & events:** Draft, schedule, and publish brevet and fest events.
- **Tracks & checkpoint controls:** Define route distances and elevations, automatically propose checkpoint opening and closing times from route geometry, and set control points.
- **Role assignments:** Grant or revoke Marshal roles for your club and Steward roles for your region.
- **Registration desk:** Review pending sign-ups, approve riders, record payments, reject registrations with a customized explanation, and export start lists as CSV or JSON.

## Is it safe to let an AI assistant make changes?

Yes, Brevly employs several safety layers:
- **Dry-run verification:** Mutating commands support `--dry-run`, allowing the assistant to preview the exact RPC payload before executing.
- **Destructive confirmations:** Dangerous operations (like revoking roles, rejecting registrations, or deleting tracks) require explicit `--yes` confirmations in non-interactive environments.
- **Strict role-based authorization:** The assistant only has access to what your Personal Access Token (`BREVLY_TOKEN`) allows. Roles are enforced on the server for every single API call.

## How do I get started?

1. Generate a Personal Access Token in **`/dash/settings`** on Brevly.
2. Set the `BREVLY_TOKEN` environment variable in your agent configuration.
3. Install the skills (`npx skills add brevlylabs/brevly`) or add `brevly mcp` to your MCP client config.
