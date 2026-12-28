import type { Meta, StoryObj } from '@storybook/react-vite'
import { scaleLinear } from 'd3-scale'
import { ChartProvider, XAxis, YAxis, LineSeries, Tooltip } from 'rough-charts'
import { chartControls, type ChartArgs } from './shared'

export default { title: 'Axes/YAxis', id: 'yaxis', ...chartControls } satisfies Meta<ChartArgs>
const readings = [
  { day: -3, value: 20 },
  { day: -1, value: 60 },
  { day: 1, value: 45 },
  { day: 3, value: 80 },
]
export const SetStartFrom: StoryObj<ChartArgs> = {
  render: (args) => (
    <ChartProvider
      title="Before and after day zero"
      data={readings}
      height={args.height}
      options={{ roughness: args.roughness, seed: 42 }}
      xScale={scaleLinear().domain([-4, 4])}
    >
      <XAxis dataKey="day" />
      <YAxis startFromX={0} />
      <LineSeries dataKey="value" options={{ stroke: args.color }} />
      <Tooltip />
    </ChartProvider>
  ),
}
