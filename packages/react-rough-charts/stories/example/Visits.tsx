import { ChartProvider, XAxis, YAxis, LineSeries, Tooltip } from 'rough-charts'

const visits = [
  { day: 'Mon', count: 30 },
  { day: 'Tue', count: 90 },
  { day: 'Wed', count: 50 },
  { day: 'Thu', count: 70 },
]

export function Visits() {
  return (
    <ChartProvider title="Daily visits" data={visits} height={300}>
      <XAxis dataKey="day" />
      <YAxis />
      <LineSeries dataKey="count" options={{ stroke: '#176b91', seed: 42 }} />
      <Tooltip />
    </ChartProvider>
  )
}
