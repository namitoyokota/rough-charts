import type { Meta, StoryObj } from '@storybook/react-vite'
import { curveStepAfter } from 'd3-shape'
import { LineSeries, Rectangle } from 'rough-charts'
import { Frame, chartControls, palette, type ChartArgs } from './shared'

export default {
  title: 'Charts/LineSeries',
  id: 'lineseries',
  ...chartControls,
} satisfies Meta<ChartArgs>
type Story = StoryObj<ChartArgs>
export const Basic: Story = {
  render: (args) => (
    <Frame {...args} title="Value and trend">
      <LineSeries dataKey="value" options={{ stroke: args.color }} />
      <LineSeries dataKey="trend" options={{ stroke: palette[1] }} />
    </Frame>
  ),
}
export const WithCustomizedShape: Story = {
  render: (args) => (
    <Frame {...args} title="Square markers">
      <LineSeries dataKey="value" options={{ stroke: args.color }}>
        {(_, { x = 0, y = 0, options }) => (
          <Rectangle
            x={x - 6}
            y={y - 6}
            width={12}
            height={12}
            options={{ ...options, fill: args.color }}
          />
        )}
      </LineSeries>
    </Frame>
  ),
}
export const WithCustomizedCurve: Story = {
  render: (args) => (
    <Frame {...args} title="Step and cardinal curves">
      <LineSeries dataKey="value" curve={curveStepAfter} options={{ stroke: args.color }} />
      <LineSeries dataKey="value" options={{ stroke: palette[1] }} />
    </Frame>
  ),
}
