# Contributing

## Setup

Use Node 24.24 or 26.15 and pnpm 12.31.0. From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
pnpm lint
pnpm format:check
```

## Tests and examples

- `pnpm test` builds libraries and runs unit and DOM tests.
- `pnpm test:components` runs browser behavior and screenshot tests.
- `pnpm test:packages` checks minimum and current isolated package consumers.
- `pnpm test:storybook` builds Storybook and visits its stories.
- `pnpm build` builds the libraries and playground.

Stories live in `packages/react-rough-charts/stories`. Use named root exports in examples. When changing chart appearance, run the Chromium screenshot suite and inspect each image and diff. Baselines use fixed seeds, fonts and viewport. Explain intentional image changes and ask a reviewer to approve the diff.

## Changesets

Add a Changeset for package behavior or public API changes with `pnpm changeset`. Select the affected packages and semver level. Review the generated file, then use `pnpm version-packages` when preparing a release. Keep published versions and the lockfile in sync.

## Troubleshooting

- Run `pnpm build:libs` if package checks report missing dist files.
- Install browser executables with `pnpm --filter rough-charts exec playwright install chromium firefox webkit`.
- Inspect failures with `pnpm --filter rough-charts exec playwright show-trace <trace.zip>`.
- Browser screenshots and traces are saved under `packages/react-rough-charts/test-results`.
- Run `pnpm install --frozen-lockfile` after workspace dependency changes.
- Read [the release rehearsal](docs/modernization/release.md) before preparing a release.
