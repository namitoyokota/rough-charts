import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Arc,
  Circle,
  Curve,
  Ellipse,
  Line,
  LinearPath,
  Path,
  Polygon,
  Rectangle,
  RoughProvider,
  type RoughOptions,
} from 'react-roughjs'
import { Swatch } from './example/Swatch'
import code from './example/Swatch.tsx?raw'

const styles = [
  'hachure',
  'solid',
  'zigzag',
  'cross-hatch',
  'dots',
  'dashed',
  'zigzag-line',
] satisfies RoughOptions['fillStyle'][]
type Args = Required<Pick<RoughOptions, 'fillStyle' | 'roughness' | 'fill'>>
export default {
  title: 'Drawing/RoughProvider',
  args: { roughness: 1, fill: '#267aa8', fillStyle: 'cross-hatch' },
  argTypes: {
    fillStyle: { control: 'select', options: styles },
    fill: { control: 'color' },
    roughness: { control: { type: 'range', min: 0, max: 5, step: 0.25 } },
  },
} satisfies Meta<Args>
type Story = StoryObj<Args>
export const FillStyle: Story = {
  render: (args) => <Swatch {...args} />,
  parameters: { docs: { source: { code, language: 'tsx' } } },
}
export const Roughness: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {[0, args.roughness, 5].map((roughness, i) => (
        <figure style={{ margin: 6 }} key={i}>
          <Swatch {...args} roughness={roughness} />
          <figcaption>Roughness {roughness}</figcaption>
        </figure>
      ))}
    </div>
  ),
}
export const Primitives: Story = {
  render: (args) => (
    <svg
      role="img"
      aria-label="Drawing primitives"
      viewBox="0 0 630 420"
      style={{ width: '100%', maxWidth: 750 }}
    >
      <RoughProvider config={{ options: { ...args, seed: 42, stroke: '#234866' } }}>
        <Rectangle x={40} y={18} width={130} height={80} />
        <Circle x={315} y={58} diameter={84} />
        <Ellipse x={525} y={58} width={152} height={72} />
        <Line x1={40} y1={235} x2={170} y2={160} />
        <LinearPath
          points={[
            [250, 235],
            [280, 170],
            [335, 210],
            [380, 155],
          ]}
        />
        <Curve
          points={[
            [455, 235],
            [490, 166],
            [540, 218],
            [595, 158],
          ]}
        />
        <Polygon
          vertices={[
            [40, 375],
            [110, 300],
            [170, 370],
          ]}
        />
        <Arc x={315} y={365} width={150} height={130} start={Math.PI} stop={2 * Math.PI} closed />
        <Path d="M 455 365 Q 525 220 595 365 Z" />
      </RoughProvider>
      {[
        'Rectangle',
        'Circle',
        'Ellipse',
        'Line',
        'LinearPath',
        'Curve',
        'Polygon',
        'Arc',
        'Path',
      ].map((label, i) => (
        <text
          key={label}
          x={105 + (i % 3) * 210}
          y={125 + Math.floor(i / 3) * 140}
          textAnchor="middle"
          fontSize={19}
        >
          {label}
        </text>
      ))}
    </svg>
  ),
}
