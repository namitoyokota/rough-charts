# Migration guide

This guide covers the modernization from the baseline recorded in [phase 1](README.md). Baseline versions were rough-charts 0.5.0, react-roughjs 0.1.3-alpha.0 and Rough.js 3.1.0. The modernized packages require React 19. Direct drawing-library use requires Rough.js 4.6.6 or later on 4.x.

## Install matching peers

```sh
npm install rough-charts react@19 react-dom@19
npm install react-roughjs react@19 roughjs@^4.6.6
```

Use matching React and React DOM releases.

## Chart setup

Use named imports from the package root:

```tsx
import { ChartProvider, XAxis, YAxis, BarSeries, Tooltip } from 'rough-charts'

const data = [{ name: 'A', value: 30 }, { name: 'B', value: 90 }]

export function Example() {
  return (
    <ChartProvider title="Results" height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <BarSeries dataKey="value" />
      <Tooltip />
    </ChartProvider>
  )
}
```

For drawing shapes directly, place the provider inside SVG:

```tsx
import { RoughProvider, Rectangle } from 'react-roughjs'

export function Shape() {
  return <svg width="200" height="100"><RoughProvider><Rectangle x={10} y={10} width={80} height={60} /></RoughProvider></svg>
}
```

Replace deep imports into package source or dist paths with named root exports. Deep paths are implementation details.

## Defaults and runtime

- Partial margins preserve explicit zero values. Review code that expected falsy values to trigger defaults.
- Zero dimensions and opacity remain zero. Check custom hidden shapes and tooltip sizing.
- Omitted chart width measures the parent, which needs a measurable browser layout.
- Accessible chart marks support keyboard interaction. Check custom handlers for duplicate work after upgrading.
- Rough.js 4 changes some fill rendering. Compare hatching and patterns with the [Storybook gallery](https://namitoyokota.github.io/rough-charts/?path=/docs/roughcharts--docs).

Both packages ship ESM and CommonJS builds with declarations. Server rendering can emit initial SVG. Browser measurement, focus, pointer handling and tooltip portals work after hydration. Use matching initial data and options on server and client to avoid hydration mismatches. Responsive sizing and interactive portals are not available during server rendering.
