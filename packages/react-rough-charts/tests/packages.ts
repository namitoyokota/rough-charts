import { withPage } from './diagnostics.ts'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'

import { preview } from 'vite'

const root = resolve(import.meta.dirname, '../../..')
const profile = process.argv[2] ?? 'current'
assert(profile === 'minimum' || profile === 'current')
const minimum = profile === 'minimum'
const consumer = mkdtempSync(join(tmpdir(), 'rough-charts-consumer-'))
const read = (file: string) => readFileSync(file, 'utf8')
const pnpm = (cwd: string, ...args: string[]) =>
  execFileSync('pnpm', args, { cwd, stdio: 'inherit' })

interface Artifact {
  name: string
  version: string
  filename: string
  size: number
  files: { path: string }[]
}

function pack(directory: string): Artifact {
  const cwd = join(root, 'packages', directory)
  const artifact: Artifact = JSON.parse(
    execFileSync('pnpm', ['pack', '--json', '--pack-destination', consumer], {
      cwd,
      encoding: 'utf8',
    }),
  )
  const files = artifact.files.map((file) => file.path)
  for (const file of [
    'package.json',
    'README.md',
    'LICENSE',
    'dist/index.js',
    'dist/index.cjs',
    'dist/index.d.ts',
    'dist/index.d.cts',
  ]) {
    assert.ok(files.includes(file), `Missing ${file} in ${artifact.name}`)
  }
  for (const file of files) {
    assert.match(
      file,
      /^(README\.md|CHANGELOG\.md|LICENSE|package\.json|dist\/.+\.(?:[cm]?js(?:\.map)?|d\.c?ts))$/,
    )
  }
  pnpm(root, 'exec', 'publint', '--strict', artifact.filename)
  pnpm(root, 'exec', 'attw', '--no-definitely-typed', artifact.filename)
  console.log(`${artifact.name}: ${artifact.size} bytes packed`)
  return artifact
}

function install(charts: Artifact, drawing: Artifact) {
  const { devDependencies: deps } = JSON.parse(
    read(join(root, 'packages/react-rough-charts/package.json')),
  )
  const { devDependencies: tools } = JSON.parse(read(join(root, 'package.json')))
  const { devDependencies: shapes } = JSON.parse(
    read(join(root, 'packages/react-roughjs/package.json')),
  )
  const local = (artifact: Artifact) => 'file:./' + basename(artifact.filename)
  const dependencies = {
    'rough-charts': local(charts),
    'react-roughjs': local(drawing),
    react: minimum ? '19.0.0' : deps.react,
    'react-dom': minimum ? '19.0.0' : deps['react-dom'],
    roughjs: shapes.roughjs,
    '@types/react': minimum ? '19.0.0' : deps['@types/react'],
    '@types/react-dom': minimum ? '19.0.0' : deps['@types/react-dom'],
    '@types/node': tools['@types/node'],
    typescript: minimum ? '7.0.2' : tools.typescript,
    vite: deps.vite,
  }
  cpSync(join(root, 'tools/consumer'), consumer, { recursive: true })
  cpSync(join(consumer, 'entries.mts'), join(consumer, 'entries.cts'))
  writeFileSync(
    join(consumer, 'package.json'),
    JSON.stringify({ private: true, type: 'module', dependencies }),
  )
  // Force the transitive dependency to use this build, even when the same version exists on npm.
  writeFileSync(
    join(consumer, 'pnpm-workspace.yaml'),
    `autoInstallPeers: false
strictPeerDependencies: true
overrides:
  react-roughjs: ${local(drawing)}
`,
  )
  pnpm(consumer, 'install', '--no-frozen-lockfile')
  for (const { name, version } of [charts, drawing]) {
    const pkg = JSON.parse(read(join(consumer, 'node_modules', name, 'package.json')))
    assert.equal(pkg.version, version)
    assert.doesNotMatch(
      JSON.stringify([pkg.dependencies, pkg.peerDependencies]),
      /workspace:|link:|file:/,
    )
    assert.equal(pkg.peerDependencies.react, '^19.0.0')
    assert.deepEqual(Object.keys(pkg.exports), ['.'])
    const entry = pkg.exports['.']
    assert.equal(entry.import.default, pkg.module)
    assert.equal(entry.require.default, pkg.main)
    assert.equal(entry.import.types, pkg.types)
    for (const branch of [entry.import, entry.require])
      assert.deepEqual(Object.keys(branch), ['types', 'default'])
    assert.equal(pkg.dependencies.react, undefined)
    assert.equal(pkg.dependencies['react-dom'], undefined)
    assert.equal(pkg.source, undefined)
    assert.equal(pkg.unpkg, undefined)
    if (name === 'rough-charts')
      assert.equal(pkg.dependencies['react-roughjs'], '^' + drawing.version)
  }
}

async function checkConsumer() {
  const tsc = [
    'exec',
    'tsc',
    '--ignoreConfig',
    '--strict',
    '--jsx',
    'react-jsx',
    '--target',
    'es2022',
    '--types',
    'node',
  ]
  pnpm(
    consumer,
    ...tsc,
    '--module',
    'nodenext',
    'entries.mts',
    'entries.cts',
    'main.tsx',
    '--outDir',
    'compiled',
  )
  pnpm(
    consumer,
    ...tsc,
    '--module',
    'esnext',
    '--moduleResolution',
    'bundler',
    '--noEmit',
    'main.tsx',
    'entries.mts',
  )
  for (const entry of ['entries.mjs', 'entries.cjs']) {
    execFileSync(process.execPath, ['compiled/' + entry], { cwd: consumer, stdio: 'inherit' })
  }
  pnpm(consumer, 'exec', 'vite', 'build')
  const assets = join(consumer, 'dist/assets')
  const code = readdirSync(assets)
    .filter((file) => file.endsWith('.js'))
    .map((file) => read(join(assets, file)))
    .join('\n')
  assert.match(code, /BarSeries/)
  assert.doesNotMatch(code, /ArcSeries|AreaSeries|LineSeries|LinearPath/)
  console.log('Consumer JS (minified, gzip):', gzipSync(code).length, 'bytes')
  const server = await preview({
    root: consumer,
    configFile: false,
    preview: { host: '127.0.0.1', port: 0 },
  })
  try {
    await withPage('packages-' + profile, async (page) => {
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      await page.goto(server.resolvedUrls!.local[0])
      await page
        .getByRole('img', { name: 'Sample circle' })
        .locator('path')
        .first()
        .waitFor({ state: 'attached' })
      await page.getByRole('img', { name: 'Monday visits: 30' }).hover()
      await page.getByRole('tooltip').getByText('visits: 30').waitFor()
      assert.deepEqual(errors, [])
    })
  } finally {
    await server.close()
  }
}

try {
  const drawing = pack('react-roughjs')
  const charts = pack('react-rough-charts')
  install(charts, drawing)
  await checkConsumer()
  console.log('Package checks passed on', process.version, profile)
} finally {
  rmSync(consumer, { recursive: true, force: true })
}
