import { Rectangle, RoughProvider, type RoughOptions } from 'react-roughjs'

export function Swatch({
  fillStyle = 'cross-hatch',
  roughness = 1,
  fill = '#267aa8',
}: RoughOptions) {
  return (
    <svg width={260} height={160} role="img" aria-label={`A ${fillStyle} rectangle`}>
      <RoughProvider config={{ options: { seed: 42 } }}>
        <Rectangle
          x={12}
          y={12}
          width={236}
          height={136}
          options={{ fill, fillStyle, roughness, hachureGap: 7, stroke: '#234866' }}
        />
      </RoughProvider>
    </svg>
  )
}
