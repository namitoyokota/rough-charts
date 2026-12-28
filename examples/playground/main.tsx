import { createRoot } from 'react-dom/client'
import { ChartProvider, BarSeries, LineSeries, Tooltip, XAxis, YAxis } from 'rough-charts'

const data = [
  { name: 'A', value: 30, trend: 60 },
  { name: 'B', value: 90, trend: 40 },
  { name: 'C', value: 50, trend: 80 },
  { name: 'D', value: 70, trend: 45 },
]

createRoot(document.getElementById('root')!).render(
  <article style={{ maxWidth: 720, margin: '8vh auto', fontFamily: 'system-ui', color: '#234866' }}>
    <h1>Rough Charts</h1>
    <p>Hover over a bar or point to see its value.</p>
    <ChartProvider height={360} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <BarSeries dataKey="value" options={{ stroke: '#234866', fill: '#559bcb' }} />
      <LineSeries dataKey="trend" options={{ stroke: '#bd452b' }} />
      <Tooltip />
    </ChartProvider>
  </article>,
)
