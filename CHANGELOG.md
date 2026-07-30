# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- GitHub community files, CI, Docker configuration, product documentation, and
  Playwright end-to-end tests.
- File-backed question bank with at least 15 everyday scenes.
- Question-bank page, direct practice selection, and random round selection.
- AI-only generation flow that stores successful rounds in the question bank.
- History clearing and stricter completed-round validation.
- Reward page with 15 original circular animal stickers and completion
  animation.
- Progress-aware squirrel reactions.
- Free switching among all five tasks with per-task draft preservation.

### Changed

- Normal startup and next-round actions now use the question bank without
  invoking OpenAI.
- Tasks may be completed in any order.
- Calculation layouts use a long working line and grade only the final answer.
- Only completed and server-validated rounds enter history.
- Practice drafts, hints, feedback, and progress survive route changes.

## [1.0.0] - 2026-07-29

### Added

- German Grade 2 practice rounds with verified curated content.
- AI-generated exercise rounds and watercolor scene illustrations.
- Five exercise types including reading, money, multi-step, multiplication,
  and mathematical reasoning.
- React Router pages for practice, scene history, and round details.
- File-based history grouped by everyday situation.
- Browser progress restoration and a durable pending-history outbox.
- Responsive desktop and mobile layouts.
