import { defineConfig } from 'tsdown'

export default defineConfig({
  cwd: process.cwd(),
  entry: ['src/index.tsx'],
  tsconfig: 'tsconfig.build.json',
  format: ['esm', 'cjs'],
  fixedExtension: false,
  // Preserve component boundaries so unused displayName assignments can be dropped.
  unbundle: true,
  deps: { neverBundle: true },
  dts: true,
  target: 'es2022',
  sourcemap: true,
  clean: true,
})
