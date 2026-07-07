<!--
Sync Impact Report
Version change: template -> 1.0.0
Modified principles: template placeholders -> Agent Chat Tool principles
Added sections: Product Scope, Development Workflow
Removed sections: none
Templates requiring updates: ✅ reviewed .specify/templates/spec-template.md; ✅ reviewed .specify/templates/plan-template.md; ✅ reviewed .specify/templates/tasks-template.md
Follow-up TODOs: none
-->

# Agent Chat Tool Constitution

## Core Principles

### I. User-Visible Agent Value
Every feature MUST improve the chat user's ability to ask, refine, and complete
tasks through an agent conversation. Work that does not change user-visible
behavior MUST be tied to reliability, security, or maintainability.

### II. Secure Model Integration
API keys and provider credentials MUST stay server-side and outside committed
files. Browser code MUST call local application endpoints rather than model
providers directly. Configuration MUST be documented with `.env.example`.

### III. LangChain-Centered Agent Design
Agent orchestration MUST use LangChain.js primitives for model calls, tools, and
message handling. Custom abstractions are allowed only when they simplify app
integration without hiding LangChain behavior needed for debugging.

### IV. Testable Conversation Behavior
Core chat behavior MUST have automated tests for request validation, failure
handling, and transcript persistence. User stories MUST include an independent
manual validation path in `quickstart.md`.

### V. Simple Local-First Operation
The application MUST run locally with one install command and one dev command.
Dependencies SHOULD remain minimal, and the default experience MUST not require
external infrastructure beyond a configured model provider key.

## Product Scope

This project delivers a local web-based agent chat tool. The initial scope covers
single-user browser chat, short-term conversation memory, and a small set of safe
server-side tools. Multi-user accounts, billing, persistent databases, and
production deployment automation are out of scope unless specified later.

## Development Workflow

Feature work follows Spec Kit: constitution, specification, plan, tasks, then
implementation. Each feature MUST keep generated artifacts under `specs/` and
update `AGENTS.md` when the active plan changes. Tests and quickstart validation
MUST pass before work is considered complete.

## Governance

This constitution supersedes conflicting project guidance. Amendments require a
documented rationale, an updated Sync Impact Report, and a semantic version bump:
MAJOR for principle removals or incompatible governance changes, MINOR for new
principles or expanded requirements, PATCH for clarifications. Pull requests
must state whether they comply with the constitution or justify exceptions.

**Version**: 1.0.0 | **Ratified**: 2026-06-16 | **Last Amended**: 2026-06-16
