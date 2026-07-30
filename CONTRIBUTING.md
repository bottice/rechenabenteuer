# Contributing to RechenAbenteuer

Thank you for helping improve RechenAbenteuer.

## Development setup

1. Fork the repository and create a branch from `main`.
2. Install Node.js 22 and run `npm ci`.
3. Copy `.env.example` to `.env`. An API key is optional.
4. Run `npm run dev`.

Use focused branch names such as `feature/new-history-filter` or
`fix/mobile-equation-layout`.

## Educational requirements

All generated and curated exercises must:

- use short, natural German suitable for Grade 2 in Bavaria;
- keep addition and subtraction within 0–100;
- use multiplication factors from 1–10;
- avoid division unless a feature explicitly introduces it;
- avoid negative intermediate results;
- use no more than three calculation steps;
- include every fact needed for one unambiguous solution;
- use whole euro amounts by default.

Read `AGENTS.md` before changing exercise content or validation.

## Code quality

Before opening a pull request:

```bash
npm run build
npm run test:e2e
```

Do not commit `.env`, API keys, generated runtime images, personal exercise
history, Playwright reports, or `node_modules`.

When changing routes, APIs, question-bank schemas, browser-storage formats, or
AI behavior, update the corresponding documentation. Use an explicit storage
version or migration when persisted browser data changes.

## Pull requests

- Explain the user-visible change and why it is needed.
- Keep unrelated changes out of the same pull request.
- Add or update tests for changed behavior.
- Include desktop and mobile screenshots for visual changes.
- Confirm that the browser console has no new warnings or errors.
- Keep question-bank scenes and illustration paths aligned.
- Preserve the rule that a round contains exactly five validated tasks.
- Grade calculation tasks from the final answer only; working lines are not
  interactive answer fields.
- Update the reward catalog and tests together when stickers change.

By contributing, you agree that your contributions are licensed under the MIT
License.
