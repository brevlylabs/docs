---
title: "Manage events with an AI assistant"
description: "Connect AI assistants and automation scripts to Brevly via the CLI and Model Context Protocol (MCP) using role-based access tokens and dry-run previews."
sidebar:
  order: 11
---

Brevly supports automation and AI assistants (such as Claude Desktop, Claude Code, Gemini CLI, or custom scripts) for authorized organizers and platform administrators who want to script or delegate club and event operations.

## How your assistant connects

1. **Model Context Protocol (MCP):** run `brevly mcp` as a local stdio server in your AI tool configuration. It exposes curated, context-efficient tools covering club, event, track, control, role, and registration management.
2. **Command Line (`brevly`):** execute commands directly with `--json` output and `BREVLY_TOKEN` in shell-based workflows or CI scripts.

## What automation can do

Everything your access token is authorized to perform in the workspace:

- **Club management:** create or update clubs, handles, and descriptions.
- **Calendar & events:** draft, schedule, update, and publish events.
- **Tracks & controls:** define distances, elevations, and routes, propose control time windows from route geometry, and save checkpoint sets.
- **Role assignments:** grant or revoke club Marshal and regional Steward roles (where permitted).
- **Registration desk:** review pending entries, approve riders, record payments, reject with a reason, and export start lists as CSV or JSON.

## Built-in safety layers

- **Dry-run previews:** mutating commands support `--dry-run` so you or your assistant can preview the exact request before changing live data.
- **Explicit confirmations:** destructive actions (such as revoking roles, rejecting registrations, or deleting tracks) require explicit confirmation (`--yes` in non-interactive runs).
- **Server-side authorization:** every API call enforces the exact permissions attached to your Personal Access Token (`BREVLY_TOKEN`).

## Quick start

1. Generate a Personal Access Token in your workspace **Settings**.
2. Configure `BREVLY_TOKEN` in your terminal or MCP client environment (or sign in interactively via `brevly auth login`).
3. Add `brevly mcp` to your MCP client config or run `brevly --help` to explore available commands.

> **[Screenshot · `organizer-cli-mcp-setup` · `desktop-16x9`]**
> Desktop viewport showing workspace Settings token management alongside a terminal displaying `brevly auth status` and a `--dry-run` command preview.

## Related

- [API reference](/api/) — public read-only HTTP and OpenAPI specification.
- [Create and publish events](/organizers/create-and-publish-events/) — the same event lifecycle in the browser UI.
