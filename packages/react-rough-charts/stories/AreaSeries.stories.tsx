import type { Meta, StoryObj } from '@storybook/react-vite'
import { AreaSeries } from 'rough-charts'
import { Frame, chartControls, palette, type ChartArgs } from './shared'

export default {
  title: 'Charts/AreaSeries',
  id: 'areaseries',
  ...chartControls,
} satisfies Meta<ChartArgs>
type Story = StoryObj<ChartArgs>
export const Basic: Story = {
  render: (args) => (
    <Frame {...args} title="Value by category">
      <AreaSeries dataKey="value" options={{ fill: args.color }} />
    </Frame>
  ),
}
export const Stacked: Story = {
  render: (args) => (
    <Frame {...args} title="Stacked value, trend and goal">
      <AreaSeries dataKey="value" options={{ fill: args.color }} />
      <AreaSeries dataKey="trend" options={{ fill: palette[1] }} />
      <AreaSeries dataKey="goal" options={{ fill: palette[2] }} />
    </Frame>
  ),
}
