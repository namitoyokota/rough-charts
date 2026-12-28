import { createRoot } from 'react-dom/client'
import { BarSeries, ChartProvider, XAxis, YAxis, Tooltip } from 'rough-charts'
import { Circle, RoughProvider, type RoughOptions } from 'react-roughjs'

const options: RoughOptions = { seed: 42, fill: 'teal' }
const data = [{ day: 'Monday', visits: 30 }]

createRoot(document.querySelector('main')!).render(
  <>
    <ChartProvider title="Visits" data={data} width={400} height={240}>
      <XAxis dataKey="day" />
      <YAxis />
      <BarSeries dataKey="visits" options={options} />
      <Tooltip />
    </ChartProvider>
    <svg width={100} height={100}>
      <RoughProvider>
        <Circle aria-label="Sample circle" x={50} y={50} diameter={80} options={options} />
      </RoughProvider>
    </svg>
  </>,
)
