# Security policy

## Supported version

Security fixes are applied to the latest version on the `main` branch.

## Reporting a vulnerability

Please use GitHub's private vulnerability reporting feature for this
repository. Do not open a public issue for suspected vulnerabilities and do
not include secrets, API keys, private exercise histories, or student
information in reports.

Include:

- affected version or commit;
- reproduction steps;
- expected and observed impact;
- suggested mitigation, if known.

## Secret handling

- Keep `OPENAI_API_KEY` only in `.env` or the deployment platform's secret
  manager.
- Never expose the key through a `VITE_*` variable.
- Revoke and replace any key that is accidentally committed or shared.
- Treat files under `data/history/scenes/` as user data.
- Treat generated additions under `data/question-bank/` as application data.

## Deployment trust boundary

The local application does not include user authentication. In particular,
history read/write/clear operations and AI generation are intended for a
trusted local or classroom instance. Before exposing the server publicly, add
authentication, authorization, request-size limits, and rate limiting.

Sticker rewards are stored only in the browser and should not be treated as a
trusted server-side record.

## Known dependency advisory

The currently available React Router release is affected by
`GHSA-qwww-vcr4-c8h2` in React Server Components action processing.
RechenAbenteuer uses only client-side `BrowserRouter` routes and does not use
React Server Components, server actions, SSR, or React Router framework mode,
so the vulnerable code path is not exposed by this application. The dependency
is pinned and monitored by Dependabot until a patched release is available.

The maintainers will acknowledge a valid report as soon as practical and
coordinate disclosure after a fix is available.
