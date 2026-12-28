# Modernization of Rough Charts

Ship a tested pair of npm packages that existing users can migrate to without losing the hand-drawn appearance or chart interactions.

| Workspace | Published name | Starting version in this repo |
| --- | --- | --- |
| [Drawing primitives](../../packages/react-roughjs) | `react-roughjs` | `0.1.3-alpha.0` |
| [Chart components](../../packages/react-rough-charts) | `rough-charts` | `0.5.0` |

Keep the eight phases below as review milestones. Start with phase 1, then complete the first two tasks in phase 3 before installing the phase 2 upgrades. Build and test the drawing package first. Add regression tests alongside each change and consolidate them in CI in phase 7. Check off tasks only when the corresponding change is verified.

## 1. Define support and capture current behavior

**Complete · 2026-12-27.** See the [legacy screenshots, interaction results, API inventory and migration decisions](baseline/README.md). These are release targets for both packages. Phase 7 verifies them before we claim compatibility.

| Surface | Minimum and development target | Reason and release check |
| --- | --- | --- |
| [Node.js](https://nodejs.org/en/about/previous-releases) | 24.24.0 on 24 LTS and 26.15.1 on 26 LTS. Develop and release on 26.15.1. | Start with the current patches of two consecutive LTS lines to limit the tooling matrix. Test both floors and keep CI current within each line. |
| [React and React DOM](https://react.dev/versions) | Matching 19.x pairs from 19.0.0. Develop on 19.3.1. | Use one major with the modern JSX transform and [React 19 component semantics](https://react.dev/blog/2024/04/25/react-19-upgrade-guide). Test the minimum and latest stable pairs. |
| [TypeScript](https://www.typescriptlang.org/) | 7.0.2 minimum, 7.1.2 for development | Cover the first stable 7.0 compiler and the current minor without maintaining older declaration variants. Compile consumer fixtures on both. |
| Browsers | Chrome and Edge 158–159, Firefox 161–162, Safari and iOS Safari 27.2–27.3 | Cover the latest two stable versions per browser to allow one release of upgrade lag. Refresh at release and check SVG rendering, sizing and interaction on each. |

Version sources were npm registry metadata and Browserslist with `caniuse-lite@1.0.30001835` using the last two versions of each listed browser. Recheck tool engine requirements in phase 3. The Node targets govern development, CI and server-side consumers.

- [x] Record version floors, development versions, browser targets and rationale.
- [x] Compare published packages with both source barrels and inventory exports, props, defaults, events and distribution formats.
- [x] Save six fixed examples, screenshots, tooltip results and reproduction limits.
- [x] Define the compatibility contract and proposed 1.0.0 migrations for both libraries.

## 2. Upgrade the runtime and types

**Complete · 2026-12-27.** Use Node 26.15.1 and pnpm 12.31.0. Run `pnpm install --frozen-lockfile` followed by `pnpm typecheck` from the repository root.

| Dependency | Previous manifest baseline | Verified workspace version |
| --- | --- | --- |
| React and React DOM | 16.10.1–16.10.2 | 19.3.1 |
| React and React DOM types | 16.9.4 and 16.9.1 | 19.3.4 and 19.3.0 |
| TypeScript and Node types | 3.6.4 and 12.11.1 | 7.1.2 and 26.6.12 |
| d3-array and types | 2.3.2, no direct types | 3.2.5 and 3.2.2 |
| d3-scale and types | 3.1.0 and 2.1.1 | 4.0.3 and 4.0.9 |
| d3-shape and types | 1.3.5 and 1.3.1 | 3.2.1 and 3.2.0 |
| Rough.js | 3.1.0 | 4.6.6 with bundled types |
| shallowequal and types | 1.1.0, no direct types | 1.1.0 and 1.1.5 |

- [x] Resolve stable npm releases and lock the workspace in [pnpm-lock.yaml](../../pnpm-lock.yaml). No temporary third-party version overrides were required. The local package retains its historical alpha version until release.
- [x] Align the React runtime and types. Verify both workspaces resolve the same React, React DOM and Rough.js installations. Separate strict library, [test](../../packages/react-rough-charts/tests/tsconfig.json) and [Storybook](../../packages/react-rough-charts/.storybook/tsconfig.json) compiler scopes.
- [x] Upgrade D3 and handle empty extents, missing band positions and nullable paths. Use area-compatible curves and supply complete arc geometry.
- [x] Use the public Rough.js import for runtime and inferred SVG, configuration and option types. The chart library supplies Rough.js to the drawing peer. Remove the drawing library's unused D3 arc branch and dependency.
- [x] Replace ignored function defaults, initialize refs, declare children, distinguish type exports and fix strict compiler errors. Remove legacy tooling dependencies and docgen loaders from the active manifests. Frozen installation passed with strict peers and no forced resolutions.

**Verification** — Both libraries and the [public API examples](../../packages/react-rough-charts/tests/public-api.tsx) passed strict checks here and in a fresh temporary workspace. A temporary esbuild harness resolved the local drawing source through the pnpm link. In Chrome 159.0.8154.113 all six [baseline examples](baseline/README.md) rendered with matching tooltip labels and dismissal. An omitted dataset and a custom A/C band domain also rendered without NaN or infinite SVG coordinates. These were manual migration checks. Automated browser coverage belongs to phase 7.

**Carry into phase 4** — Review stroke variation after Rough.js 4, group initialization after mount, zero-total arcs, custom scale behavior and native mouse handlers. The drawing context now exposes a nullable context and a group root. YAxis formatters receive numeric linear ticks, and AreaSeries requires an area-capable curve. Include these typing changes in the 1.0 migration guide.

## 3. Replace the legacy toolchain

**Complete · 2026-12-27.** Use the Node version in [`.nvmrc`](../../.nvmrc) and the pnpm version in the [root manifest](../../package.json). All commands below run from the repository root.

- [x] Pin Node 26.15.1 and pnpm 12.31.0. Link the two libraries, private playground and lint tooling in a single workspace with strict peer checks.
- [x] Verify a frozen install with no existing modules or build outputs. Remove the old Yarn lockfile, Lerna config, obsolete JSON declaration shim and legacy build scripts.
- [x] Use [tsdown](../../tsdown.config.ts) to emit ESM, CommonJS, source maps and matching declarations into separate package dist directories. Build drawings before charts and charts before the Vite playground.
- [x] Share [strict TypeScript settings](../../tsconfig.base.json) and automatic JSX. Build declarations and consumer examples against built dependency types. Keep the source mapping for standalone library type checks.
- [x] Use [ESLint flat config](../../tools/lint/index.js), React Hooks rules and Prettier. Remove obsolete lint suppressions. No Husky, Commitizen or interactive install hooks are required.
- [x] Provide root scripts and [Changesets](../../.changeset/config.json) with dependent patch updates and automatic commits disabled. Verify the proposed 1.0.0 version changes in a disposable workspace.

| Command | Purpose |
| --- | --- |
| `pnpm install --frozen-lockfile` | Install the workspace. Optional tsdown skills can remain unapproved. |
| `pnpm dev` | Build the libraries, watch both and serve the [playground](../../examples/playground/main.tsx) with Vite. Use the URL printed in the terminal. |
| `pnpm build` | Build the libraries and type-check and bundle the playground. Use `pnpm build:libs` for libraries alone. |
| `pnpm typecheck`, `pnpm lint`, `pnpm format:check` | Check sources, public API fixtures, lint rules and code formatting. Use `pnpm format` to apply formatting. |
| `pnpm storybook`, `pnpm build-storybook` | Start or statically build Storybook 11 with React and Vite. |
| `pnpm changeset`, `pnpm changeset status` | Write a release note or inspect the release plan. Run `pnpm version-packages` only when preparing a release. It edits versions, changelogs and the lockfile locally. |

**Verification** — A fresh copy passed installation, formatting, linting, type checks and both production builds. In Chrome, edits to each library appeared in the running playground. A drawing context edit can trigger a wider refresh. The [CI workflow](../../.github/workflows/nodejs.yml) runs checks on the development Node version. Pages deployment remains paused until phase 7.

**Follow-up** — typescript-eslint 8.77.0 requires TypeScript below 6.1, so the [private lint package](../../tools/lint/package.json) uses TypeScript 6.0.x. Remove that pin once the parser supports TypeScript 7. Both libraries compile with 7.1.2. Phase 4 resolved the 38 explicit-any and effect dependency warnings. Phase 6 brought the migrated examples into lint and formatting checks. Restore deployment and add the supported Node matrix in phase 7.

## 4. Modernize drawing and chart components

**Complete.** Both libraries pass strict type checks and ESLint with zero warnings. Explicit `any` and incomplete hook dependencies now fail linting.

- [x] Verify the [React 19 defaults](https://react.dev/blog/2024/04/25/react-19-upgrade-guide) with omitted and undefined margins, zero offsets, zero opacity, zero tooltip dimensions and false drawing options.
- [x] Give each drawing a stable SVG group in React tree order. Replace only its generated children when geometry changes. Update native listeners independently and clean up on unmount.
- [x] Type drawing tuples, group refs, data keys, chart context and native mouse events. Correct the internal `LinearPath` filename while preserving the named export.
- [x] Track registrations for the lifetime of each mounted axis or series. Copy caller-owned scales, recompute domains and observe parent size changes. Check empty, negative and zero-size cases and partial band domains.
- [x] Render the SVG container and accessible description on the server. Initialize Rough.js after mount and create the tooltip portal only in a browser. Verify hydration in Strict Mode.
- [x] Add chart titles, descriptions and mark labels. Hide decorative paths from assistive technology. Verify focus, keyboard activation, hover, Escape, touch and outside dismissal.

### Repeat the checks

Run `pnpm install --frozen-lockfile` and `pnpm --filter rough-charts exec playwright install chromium`, then `pnpm test:components`. With Google Chrome already installed, use `PLAYWRIGHT_CHANNEL=chrome pnpm test:components` instead of downloading Chromium. The command builds both libraries and starts a local Vite fixture.

All nine [browser tests](../../packages/react-rough-charts/tests/components.spec.tsx) passed in headless Chrome. The six [baseline examples](baseline/README.md) retained their layout, layering and tooltip text. Strokes and hatching differ slightly with Rough.js 4 and fixed seeds. The horizontal axis now stops at the plot boundary. Inspect the generated PNGs under `packages/react-rough-charts/test-results/` after a run. Pixel comparison, other browser engines and physical device testing remain for phase 7.

### Consumer notes for the migration guide

- Supply `title`, `description` or `aria-label` on `ChartProvider`. Give custom interactive shapes a descriptive `aria-label`. Enter and Space activate clickable marks.
- A shape's native mouse event now has the stable SVG group as its `currentTarget`. The nested drawing and hit paths are implementation details. Use the public callbacks instead of querying those paths.
- Series use string keys of their row type. The default band scale uses category labels. Custom scales retain their original domains and ranges outside the chart. Nonpositive pie values do not produce interactive slices.
- The server emits a chart container. Drawing paths appear after hydration. Touch checks used browser emulation, and screen-reader behavior still needs manual review.

## 5. Publish reliable package entry points

**Complete.** Verified local npm tarballs on Node 24.24.0 and 26.15.1. Package versions remain unchanged. Publication belongs to phase 8.

- [x] Verify the root export conditions, declaration order and legacy fallbacks in [rough-charts](../../packages/react-rough-charts/package.json) and [react-roughjs](../../packages/react-roughjs/package.json). ESM uses `dist/index.js` and `index.d.ts`. CommonJS uses `dist/index.cjs` and `index.d.cts`.
- [x] Keep package dependencies external in [tsdown](../../tsdown.config.ts), including React and its JSX runtime. Both libraries peer on React. Only charts peer on React DOM. Charts supply Rough.js to the drawing library and ship the D3 scale and shape types referenced by public declarations.
- [x] Verify CommonJS loading of ESM-only D3 on both supported Node releases. D3 array, scale and shape use ISC licenses. Rough.js and shallowequal use MIT. All remain external. Preserve component modules for tree shaking and mark both packages side-effect free.
- [x] Restrict imports to the package root. Retire UMD and remove stale source paths. Replace the ignore files with allowlists for dist, README and LICENSE alongside the package manifest. Verify the root MIT license is included by pnpm.
- [x] Run strict publint and Are the Types Wrong? against both archives. Check the packed dependency range, reject workspace paths and verify all 13 chart exports and 11 drawing exports in both module systems.

### Repeat the package checks

Run `pnpm test:packages` after installing Playwright Chromium as described in phase 4. To use an existing Chrome installation, run `PLAYWRIGHT_CHANNEL=chrome pnpm test:packages`. The [test runner](../../packages/react-rough-charts/tests/packages.ts) packs both libraries and installs them in a temporary directory with strict peer checks. It overrides the transitive drawing dependency with the matching tarball so a published copy cannot mask a failure.

The [consumer fixture](../../tools/consumer) compiles with TypeScript 7.1.2 under NodeNext and bundler resolution, executes import and require, and runs a minified Vite build without workspace aliases. Chrome rendered the standalone circle and chart and verified the bar tooltip. The fixture excludes unused arc, area, line and linear path components. Explicitly referencing the declared Rough.js default export fixed a NodeNext declaration error that the standalone package validators missed.

| Measurement | Result |
| --- | ---: |
| react-roughjs tarball with source maps | 14,763 bytes |
| rough-charts tarball with source maps | 34,035 bytes |
| Minified consumer JavaScript after gzip, including React and React DOM | 89,801 bytes |

These measurements describe this build. Rerun the checks when dependency versions or build settings change.

## 6. Migrate Storybook and examples

**Complete.** Storybook 11.1.0 with React and Vite serves 26 stories and two MDX pages. The gallery uses the packages built from this checkout. No deployment was performed.

- [x] Configure the [React Vite builder and Docs add-on](../../packages/react-rough-charts/.storybook/main.ts) and [typed preview](../../packages/react-rough-charts/.storybook/preview.ts). Serve Patrick Hand locally for chart labels.
- [x] Migrate all 18 legacy story exports to typed Component Story Format. Keep their story IDs, group the examples by subject and add controls for dimensions, color, roughness and fills.
- [x] Replace the generated code archive with [Visits](../../packages/react-rough-charts/stories/example/Visits.tsx) and [Swatch](../../packages/react-rough-charts/stories/example/Swatch.tsx). The docs display these type-checked files directly. Examples import public package names.
- [x] Cover both providers, all nine drawing primitives, axes, custom scales, series, composition, custom shapes and tooltips. Include responsive, empty-state and keyboard examples.
- [x] Verify every entry in development and in the static build served under `/rough-charts/`. Check the overview links, displayed source, height control, tooltip dismissal, keyboard selection and browser errors.

### Run the gallery

Run `pnpm storybook` to build both libraries and start Storybook on port 6006. Use `pnpm build-storybook` for a type-checked static build under `packages/react-rough-charts/storybook-static/`.

Run `pnpm test:storybook` with Playwright Chromium installed, or `PLAYWRIGHT_CHANNEL=chrome pnpm test:storybook` with local Chrome. To run the same [browser checks](../../packages/react-rough-charts/tests/storybook.ts) against an active development server, use `STORYBOOK_URL=http://localhost:6006/ pnpm --filter rough-charts exec node tests/storybook.ts`.

### Link and example changes

| Previous path or example | Current destination |
| --- | --- |
| `/docs/roughcharts--page` | [Overview](../../packages/react-rough-charts/stories/RoughCharts.mdx) at `/docs/roughcharts--docs` |
| `/docs/style--page` | [Style](../../packages/react-rough-charts/stories/Style.mdx) at `/docs/style--docs` |
| Phase 3 preview at `/story/charts-bar--basic` | `/story/barseries--basic` |
| Grouped bars and sized scatter points | `/story/barseries--grouped` and `/story/circleseries--bubbles` |

Append these paths to `?path=` at the Storybook root. The group and bubble examples now have separate stories so the basic stories can be compared directly with the legacy fixtures. Rough.js 4.6.6 renders the old sunburst setting as hachure, so the fill selector lists the seven distinct supported patterns.

**Visual review** — The six baseline chart types retained their geometry and layer order in Chrome. The gallery uses hand-drawn labels and fixed seeds. The basic line example adds a second series for comparison. Static asset requests and browser console checks passed without errors. Vite reported large Storybook preview and Docs chunks, and Chrome warned about a deprecated CSS value in Storybook's manager.

**Next step** — Include the browser and package suites in the supported Node matrix and restore Pages deployment in phase 7.

## 7. Automate regression checks and CI

- [x] Use Vitest for scale domains, margins, geometry and data transformations. Use React Testing Library for missing context, prop changes, event cleanup and tooltip portals.
- [x] Use Playwright for SVG layout, resize, hover, click, touch, keyboard, hydration and unmount checks in Chromium, Firefox and WebKit. Run Edge from its installed browser channel. A local native Safari smoke test confirmed SVG marks, focus tooltip and Escape dismissal.
- [x] Stabilize six Chromium screenshots with fixed Rough.js seeds, a bundled font, viewport and chart data. Keep geometry and behavior assertions separate. Playwright compares approved baselines and saves failure screenshots, diffs and traces. Pull requests call for review of changed images.
- [x] Automate isolated phase 5 tarball checks with the matching local drawing package. Run React and React DOM 19.0.0 with TypeScript 7.0.2 and the current workspace React and TypeScript versions.
- [x] Expand [nodejs.yml](../../.github/workflows/nodejs.yml) for Node 24.24.0 and 26.15.1 with frozen pnpm installs, cache, formatting, lint, type checks, tests and production builds. Run all checks on pull requests and default branch pushes. Both complete local runs passed.
- [x] Run browser and package checks against built artifacts. Retain browser failure screenshots and traces as workflow artifacts. Make Pages deployment a separate, least-permission job after successful default-branch validation.
- [x] Verify both failure controls in disposable copies. A missing package export failed publint. A duplicate click handler failed the event cleanup test. The deliberate faults were kept outside the working tree.

**Verification** — Vitest and React Testing Library passed 9 tests. The browser suite passed 33 tests on each supported Node version across Chromium, Firefox and WebKit, and 11 on Edge. Six seeded Chromium screenshots were reviewed locally. Both minimum and current isolated package profiles passed on Node 24.24.0 and 26.15.1. Formatting, lint, type checks, production builds, Storybook checks and both package profiles passed in complete local runs. Native Safari passed a local rendering and keyboard smoke test.

**Hosted follow-up** — The GitHub Actions jobs and Pages deployment need a pushed branch and successful hosted run. Screenshot changes need reviewer approval in the pull request. These external checks cannot be completed from the local workspace, so phase 7 is ready for a pull request and phase 8 can proceed after hosted CI passes.

## 8. Document, rehearse and release

- [x] Refresh root and package READMEs with support requirements, peer dependencies, installation commands, working examples and Storybook links.
- [x] Add a migration guide from the phase 1 baseline with install changes, examples, changed defaults, supported import paths, browser notes and SSR behavior.
- [x] Add contributor setup, workspace commands, test fixture and screenshot review guidance, story instructions, Changeset workflow and release troubleshooting.
- [x] Add workspace and per-package changelogs plus a coordinated major Changeset for both public packages.
- [x] Recheck workspace formatting, lint, type checks, production builds and isolated minimum/current package consumers after documentation changes.
- [x] Rehearse from a disposable clean checkout with frozen install, full builds, type checks and a minimum package consumer. Verify packed tarball contents include declarations, license, README and changelog.
- [ ] Recheck release-time dependency advisories and record exceptions before cutting a candidate. This is time-sensitive and must be repeated against the actual release date.
- [ ] Confirm npm ownership, repository metadata and trusted publishing identity with the npm maintainer. Rehearse sequential publication in a disposable registry, then test fresh npm and pnpm consumers using the documented commands.
- [ ] After approval, publish a candidate, smoke test it, promote the same versions to latest, and verify npm pages, Git tags, release notes and live Storybook links. Record dist-tag recovery and corrective patch steps.

**Verification** — Root and published package documentation is current for the modernization. Formatting, lint, builds, type checks and both isolated package profiles pass. A clean temporary checkout passed frozen installation, workspace builds, type checking and the minimum consumer test. Both package dry runs include the new changelogs. No npm publication or remote account changes were made.

**Remaining release gate** — npm ownership, trusted publishing, disposable registry testing, a current advisory review and candidate publication require the maintainer’s registry access and hosted CI. Do not mark Phase 8 complete or publish until these checks pass.

**Done** — Both packages install from npm using their documented commands, the supported matrix is green, examples are live and a maintainer can reproduce the next release from a clean checkout.
