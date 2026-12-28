import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChartProvider, XAxis, YAxis, BarSeries, Y0, Tooltip } from 'rough-charts'
import { chartControls, type ChartArgs } from './shared'

export default { title: 'Axes/XAxis', id: 'xaxis', ...chartControls } satisfies Meta<ChartArgs>
const changes = [
  { name: 'Mon', change: -15 },
  { name: 'Tue', change: 24 },
  { name: 'Wed', change: -20 },
  { name: 'Thu', change: 14 },
]
export const SetStartFrom: StoryObj<ChartArgs> = {
  render: (args) => (
    <ChartProvider
      title="Daily change"
      height={args.height}
      data={changes}
      options={{ roughness: args.roughness, seed: 42 }}
    >
      <BarSeries dataKey="change" options={{ fill: args.color }} />
      <XAxis dataKey="name" startFromY={0} />
      <YAxis />
      <Y0 />
      <Tooltip />
    </ChartProvider>
  ),
}
