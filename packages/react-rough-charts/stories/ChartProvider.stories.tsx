import type { Meta, StoryObj } from '@storybook/react-vite'
import { scaleTime, scaleLinear } from 'd3-scale'
import { ChartProvider, LineSeries, XAxis, YAxis, Tooltip } from 'rough-charts'
import { chartControls, samples, type ChartArgs } from './shared'

export default {
  title: 'Charts/ChartProvider',
  id: 'chartprovider',
  ...chartControls,
} satisfies Meta<ChartArgs>
type Story = StoryObj<ChartArgs>
const readings = [24, 29, 26, 32, 35].map((temperature, index) => ({
  date: new Date(2026, 5, index + 1),
  temperature,
}))
export const WithCustomizedScale: Story = {
  render: (args) => (
    <ChartProvider
      title="June temperatures"
      data={readings}
      height={args.height}
      xScale={scaleTime().domain([readings[0].date, readings[4].date])}
      yScale={scaleLinear().domain([20, 40])}
      options={{ roughness: args.roughness, seed: 42 }}
      margin={{ right: 40, left: 70 }}
    >
      <XAxis dataKey="date" tickCount={4} format={(date) => 'Jun ' + new Date(date).getDate()} />
      <YAxis tickCount={5} format={(n) => n + ' °C'} />
      <LineSeries dataKey="temperature" options={{ stroke: args.color }} />
      <Tooltip<(typeof readings)[number]>>
        {(row) => `Jun ${row.date.getDate()} · ${row.temperature} °C`}
      </Tooltip>
    </ChartProvider>
  ),
}
export const Responsive: StoryObj<ChartArgs & { width: number }> = {
  args: { width: 75 },
  argTypes: {
    width: { control: { type: 'range', min: 40, max: 100, step: 5 }, name: 'Parent width (%)' },
  },
  render: ({ width, height, roughness, color }) => (
    <div style={{ width: width + '%', height, outline: '1px dashed #90a4ae' }}>
      <ChartProvider title="Container-sized chart" data={samples} options={{ seed: 42, roughness }}>
        <XAxis dataKey="name" />
        <YAxis />
        <LineSeries dataKey="value" options={{ stroke: color }} />
        <Tooltip />
      </ChartProvider>
    </div>
  ),
}
export const Empty: Story = {
  render: (args) => (
    <div style={{ position: 'relative' }}>
      <ChartProvider
        data={[]}
        title="No samples"
        height={args.height}
        options={{ roughness: args.roughness, stroke: args.color }}
      >
        <XAxis dataKey="name" />
        <YAxis />
        <LineSeries dataKey="value" />
        <Tooltip />
      </ChartProvider>
      <p
        role="status"
        style={{ position: 'absolute', top: '40%', width: '100%', textAlign: 'center' }}
      >
        No observations for this period.
      </p>
    </div>
  ),
}
