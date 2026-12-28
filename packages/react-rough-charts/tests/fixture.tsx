import * as React from 'react'
import { scaleBand, scaleLinear } from 'd3-scale'
import {
  ChartProvider,
  XAxis,
  YAxis,
  BarSeries,
  LineSeries,
  AreaSeries,
  CircleSeries,
  ArcSeries,
  Tooltip,
  Rectangle,
} from 'rough-charts'

export const series = {
  Bar: BarSeries,
  Line: LineSeries,
  Area: AreaSeries,
  Circle: CircleSeries,
  Arc: ArcSeries,
  Composed: BarSeries,
}
export type Kind = keyof typeof series
export const xScale = scaleBand<string>().domain(['A', 'C']).range([1, 2])
export const yScale = scaleLinear().domain([-100, 100]).range([3, 4])
const data = [30, 90, 50, 70].map((value, i) => ({
  name: 'ABCD'[i],
  value,
  trend: [60, 40, 80, 45][i],
}))
const negative = data.map((row) => ({ ...row, value: -row.value }))

export interface Settings {
  kind: Kind
  mode?: 'empty' | 'negative' | 'custom' | 'zero' | 'single' | 'noTotal'
  callback?: string
}
export function fixture({ kind, mode, callback }: Settings) {
  const Series = series[kind]
  return (
    <React.StrictMode>
      <ChartProvider
        options={{ seed: 42 }}
        title="Results"
        description="Four samples"
        data={
          mode === 'empty'
            ? undefined
            : mode === 'negative'
              ? negative
              : mode === 'noTotal'
                ? data.map((row) => ({ ...row, value: 0 }))
                : data
        }
        margin={mode === 'zero' ? { left: 0, top: 0 } : { left: undefined }}
        xScale={mode === 'custom' ? xScale : undefined}
        yScale={mode === 'custom' ? yScale : undefined}
      >
        {kind !== 'Arc' && (
          <>
            <XAxis dataKey="name" />
            <YAxis />
          </>
        )}
        {callback ? (
          <BarSeries dataKey="value">
            {(_, props) => (
              <Rectangle
                {...props}
                opacity={mode === 'zero' ? 0 : undefined}
                options={{ ...props.options, disableMultiStroke: false }}
                onClick={(event) => {
                  if (!(event.currentTarget instanceof SVGGElement)) throw Error('Not an SVG group')
                  document.body.dataset.count = String(Number(document.body.dataset.count ?? 0) + 1)
                  document.body.dataset.clicked = callback
                }}
              />
            )}
          </BarSeries>
        ) : (
          <Series
            dataKey="value"
            options={{ seed: 42, stroke: '#234866', fill: kind === 'Line' ? undefined : '#559bcb' }}
          />
        )}
        {kind === 'Composed' && mode !== 'single' && (
          <LineSeries dataKey="trend" options={{ seed: 42, stroke: '#bd452b' }} />
        )}
        <Tooltip
          height={mode === 'zero' ? 0 : undefined}
          fontSize={mode === 'zero' ? 0 : undefined}
        />
      </ChartProvider>
    </React.StrictMode>
  )
}
