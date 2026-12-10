# Modernization of Rough Charts

1. Define the supported Node.js, React, TypeScript, and browser versions, along with compatibility and API stability goals for both packages.
2. Upgrade React, React DOM, TypeScript, D3, Rough.js, and their type packages to current stable compatible releases, then resolve API and typing changes across both libraries.
3. Replace the legacy Lerna, Yarn, Microbundle, and Parcel setup with a maintained workspace, package manager, and build toolchain that fits the monorepo.
4. Modernize the chart and drawing components around current React and TypeScript practices while preserving the public API where practical and documenting any breaking changes.
5. Configure production builds to publish correct ESM, CommonJS, and type entry points, explicit package exports, and only the runtime dependencies each package needs.
6. Migrate the Storybook stories and documentation to a supported Storybook version and make the examples work with the modernized packages.
7. Add focused unit and integration tests for rendering, interactions, and package entry points, and run tests, type checks, linting, and builds in CI on supported Node.js versions.
8. Refresh installation, usage, migration, and contribution documentation, then verify clean package installation and publishing workflows for both packages.
