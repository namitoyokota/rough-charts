# React Rough.js

Draw hand-sketched SVG shapes using React 19 and Rough.js 4.6.6 or later on the 4.x line.

```sh
npm install react-roughjs react@19 roughjs@^4.6.6
```

```tsx
import { RoughProvider, Circle, Rectangle } from 'react-roughjs'

export function Shapes() {
  return (
    <svg width={300} height={120} role="img" aria-label="A square and a circle">
      <RoughProvider>
        <Rectangle x={10} y={10} width={100} height={100} options={{ fill: 'coral' }} />
        <Circle x={200} y={60} diameter={100} options={{ fill: 'steelblue' }} />
      </RoughProvider>
    </svg>
  )
}
```

Place the provider inside an SVG element. Use named imports from the package root. Both ES modules and CommonJS include TypeScript declarations.

[Documentation and source](https://github.com/namitoyokota/rough-charts) · MIT
