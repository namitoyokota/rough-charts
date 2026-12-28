import type { Meta, StoryObj } from '@storybook/react-vite'
import { scaleLinear } from 'd3-scale'
import { ChartProvider, CircleSeries, Circle, XAxis, YAxis, Tooltip } from 'rough-charts'
import { chartControls, Frame, palette, type ChartArgs } from './shared'

export default {
  title: 'Charts/CircleSeries',
  id: 'circleseries',
  ...chartControls,
} satisfies Meta<ChartArgs>
type Story = StoryObj<ChartArgs>
export const Basic: Story = {
  render: (args) => (
    <Frame {...args} title="Category points">
      <CircleSeries dataKey="value" options={{ fill: args.color }} />
    </Frame>
  ),
}
const measurements = [
  { height: 135, weight: 32 },
  { height: 156, weight: 48 },
  { height: 169, weight: 62 },
  { height: 184, weight: 85 },
]
export const Bubbles: Story = {
  render: (args) => (
    <ChartProvider
      title="Height and weight"
      height={args.height}
      data={measurements}
      xScale={scaleLinear().domain([120, 200])}
      yScale={scaleLinear().domain([0, 100])}
      options={{ roughness: args.roughness, seed: 42 }}
      margin={{ left: 72, right: 36 }}
    >
      <XAxis dataKey="height" tickCount={5} format={(tick) => tick + ' cm'} />
      <YAxis dataKey="weight" tickCount={5} format={(tick) => tick + ' kg'} />
      <CircleSeries dataKey="weight">
        {(_, shape, i) => (
          <Circle
            {...shape}
            diameter={12 + i * 8}
            options={{ ...shape.options, fill: i ? palette[i] : args.color }}
          />
        )}
      </CircleSeries>
      <Tooltip />
    </ChartProvider>
  ),
}
