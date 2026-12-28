# React Rough.js

Hand-sketched SVG shapes for React 19 and Rough.js 4.6.6 or later on 4.x.

## Support

| Requirement | Supported versions |
| --- | --- |
| Node.js | 24.24 or 26.15 for development and SSR |
| React | 19.x, starting at 19.0 |
| Rough.js | 4.6.6 or later on 4.x |
| TypeScript | 7.0.2 or later |
| Browsers | Current Chrome, Edge, Firefox and Safari |

```sh
npm install react-roughjs react@19 roughjs@^4.6.6
```

## Example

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

Place the provider inside SVG and use named root exports. ESM and CommonJS builds include TypeScript declarations.

[Documentation and source](https://github.com/namitoyokota/rough-charts) · MIT
