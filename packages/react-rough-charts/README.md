# Rough Charts

Responsive, accessible hand-drawn SVG charts for React 19.

## Support

| Requirement | Supported versions |
| --- | --- |
| Node.js | 24.24 or 26.15 for development and SSR |
| React and React DOM | Matching 19.x versions, starting at 19.0 |
| TypeScript | 7.0.2 or later |
| Browsers | Current Chrome, Edge, Firefox and Safari |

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

Give the parent a measurable size when width is omitted. Server rendering emits initial SVG, while sizing and tooltip portals need browser hydration with matching initial data. Use named root imports. ESM and CommonJS builds include TypeScript declarations.

Explore the [Storybook examples](https://namitoyokota.github.io/rough-charts/?path=/docs/roughcharts--docs) and [migration guide](../../docs/modernization/migration.md).

[Source](https://github.com/namitoyokota/rough-charts) · MIT
