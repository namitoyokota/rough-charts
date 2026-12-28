import type { Meta, StoryObj } from '@storybook/react-vite'
import { BarSeries, LineSeries } from 'rough-charts'
import { Frame, chartControls, type ChartArgs } from './shared'

export default {
  title: 'Charts/Composed',
  id: 'compose-series-in-rough-charts',
  ...chartControls,
} satisfies Meta<ChartArgs>
export const Basic: StoryObj<ChartArgs> = {
  render: (args) => (
    <Frame {...args} title="Values and trend">
      <BarSeries dataKey="value" options={{ fill: args.color }} />
      <LineSeries dataKey="trend" options={{ stroke: '#bd452b' }} />
    </Frame>
  ),
}
