# Rough Charts

Compose hand-drawn SVG charts with React 19. Install the library alongside matching React and React DOM versions.

```sh
npm install rough-charts react@19 react-dom@19
```

```tsx
import { ChartProvider, XAxis, YAxis, BarSeries, Tooltip } from 'rough-charts'

const data = [
  { day: 'Mon', visits: 30 },
  { day: 'Tue', visits: 90 },
  { day: 'Wed', visits: 50 },
]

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

The chart measures its parent when you omit the width. Use named imports from the package root. Both ES modules and CommonJS include TypeScript declarations.

[Documentation and source](https://github.com/namitoyokota/rough-charts) · MIT
