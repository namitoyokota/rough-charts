# Release rehearsal

This procedure covers local checks. Publishing requires an authorized npm maintainer and a reviewed release pull request.

## Before versioning

1. Start from a clean checkout on a supported Node version.
2. Run frozen install, format, lint, typecheck, build, unit tests, browser tests, Storybook tests and package tests.
3. Review the migration guide, package changelogs and package READMEs.
4. Check package contents with `pnpm --filter react-roughjs pack --dry-run` and `pnpm --filter rough-charts pack --dry-run`.
5. Add Changesets for both packages. Version react-roughjs first because rough-charts depends on it.

## Registry rehearsal and publish

Use a disposable registry such as Verdaccio in a separate local environment. Do not point rehearsal commands at npm. Publish react-roughjs to that registry first, then publish rough-charts against the exact drawing package version. Install each package in fresh npm and pnpm projects. Verify ESM, CommonJS, declarations, one React installation, resolved drawing package and a production browser render.

Before npm publish, a maintainer should verify npm ownership, two-factor settings, repository metadata and CI identity. Configure npm trusted publishing if supported by the npm account. Keep publish permissions out of pull-request jobs.

Publish a reviewed candidate under a dist-tag, repeat clean consumer checks, and promote the tested versions to latest only after approval. Verify npm pages, Git tags, release notes and Storybook URL. Never overwrite a published version.

## Recovery

If a candidate is faulty, move its dist-tag back to the last verified version and publish a corrective patch with a new version. Record the affected version, symptoms, restored tag and follow-up Changeset. Do not delete or replace a published version.
