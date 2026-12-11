# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A tiny dependency-free Node.js CLI notes tool, used as a Git practice sandbox for a Claude Code course (the README describes the lesson tasks). There is no build step, linter, or test suite.

## Commands

- `node notes.js add <text>` / `list` / `delete <id>` — run the app (`npm start` is equivalent to `node notes.js`)
- `node scripts/check.js` — the CI check; it only verifies that `notes.md` exists in the current directory and is non-empty. It runs on every pull request via `.github/workflows/check.yml` (Node 22).

## Architecture

- `notes.js` — entry point; parses `process.argv` and dispatches commands in a `switch`.
- `lib/store.js` — persistence. Reads/writes `notes.json` at the repo root as `{ nextId, notes: [{id, text}] }`. A missing or corrupt file silently falls back to an empty store. `notes.json` is gitignored.
- `lib/config.js` — app settings (currently only `SESSION_TIMEOUT_MINUTES`, shown in the default help output).

## Workflow notes

- Course PRs must include a non-empty `notes.md`, or the CI check fails. PRs target the main upstream repository, not a fork.
