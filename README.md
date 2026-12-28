# Rough Charts

Responsive, accessible hand-drawn SVG charts for React 19.

## Demo

Explore the [live Storybook](https://namitoyokota.github.io/rough-charts/?path=/docs/roughcharts--docs), or run it locally with `pnpm install --frozen-lockfile` and `pnpm storybook`.

## Requirements

- React and React DOM 19.x, matching versions starting at 19.0
- Node 24.24 or 26.15 for development and server-side rendering
- Current Chrome, Edge, Firefox or Safari
- TypeScript 7.0.2 or later for TypeScript consumers

## Install

```sh
npm install rough-charts react@19 react-dom@19
```

## Example

```tsx
import { ChartProvider, XAxis, YAxis, BarSeries, Tooltip } from 'rough-charts'

const data = [{ day: 'Mon', visits: 30 }, { day: 'Tue', visits: 90 }]

export function Visits() {
  return (
    <ChartProvider title="Daily visits" height={300} data={data}>
      <XAxis dataKey="day" />
      <YAxis />
      <BarSeries dataKey="visits" options={{ fill: '#559bcb' }} />
      <Tooltip />
    </ChartProvider>
  )
}
```

Give the parent a measurable size when width is omitted. Server rendering emits initial SVG, while sizing and tooltip portals need browser hydration with matching initial data. See the [migration guide](docs/modernization/migration.md), [contribution guide](CONTRIBUTING.md) and [release rehearsal](docs/modernization/release.md).

[MIT license](LICENSE)
