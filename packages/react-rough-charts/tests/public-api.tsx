import { scaleBand } from 'd3-scale'
import { curveLinear } from 'd3-shape'
import { RoughProvider, LinearPath, type RoughOptions } from 'react-roughjs'
import {
  ChartProvider,
  XAxis,
  YAxis,
  BarSeries,
  LineSeries,
  CircleSeries,
  AreaSeries,
  ArcSeries,
  Circle,
  Rectangle,
  Tooltip,
} from '../src'

const data = [
  { name: 'A', value: 30 },
  { name: 'B', value: 90 },
]
const options: RoughOptions = { seed: 42, fillStyle: 'hachure' }

export const chart = (
  <ChartProvider width={480} height={300} data={data} xScale={scaleBand<string>()}>
    <XAxis dataKey="name" />
    <YAxis />
    <BarSeries dataKey="value">
      {(_, props) => <Rectangle {...props} onClick={(event) => event.preventDefault()} />}
    </BarSeries>
    <LineSeries dataKey="value" curve={curveLinear} />
    <AreaSeries dataKey="value" />
    <CircleSeries dataKey="value">{(_, props) => <Circle {...props} />}</CircleSeries>
    <Tooltip />
  </ChartProvider>
)

export const pie = (
  <ChartProvider width={480} height={300} data={data}>
    <ArcSeries dataKey="value" />
  </ChartProvider>
)

export const drawing = (
  <svg>
    <RoughProvider config={{ options }}>
      <LinearPath
        points={[
          [0, 0],
          [10, 10],
        ]}
      />
    </RoughProvider>
  </svg>
)
