import * as React from 'react'
import * as d3Shape from 'd3-shape'
import { Path, CircleProps } from 'react-roughjs'
import { type Row, BaseChartComponentProps, Curve } from '../baseTypes'
import { useChartContext } from '../hooks/useChartContext'
import { scaleRows, getBandWidth } from '../utils'
import { CircleSeries } from './CircleSeries'

export interface LineSeriesProps<T extends object = Row> extends BaseChartComponentProps<T> {
  dataKey: keyof T & string
  curve?: Curve
  children?: (item: T, props: CircleProps, index: number) => React.ReactNode
}

export const LineSeries = <T extends object = Row>(props: LineSeriesProps<T>) => {
  const { scaleData, data, options } = useChartContext(props, 'lineDataKeys')
  const { xScale, yScale, xDataKey } = scaleData
  const { dataKey, curve = d3Shape.curveCardinal.tension(0.5) } = props
  if (!xScale || !yScale || !dataKey || !xDataKey) {
    return null
  }

  const bandwidth = getBandWidth(xScale)
  const rows = scaleRows(data, xDataKey, xScale)
  const points: [number, number][] = rows.map(({ item, x }) => [x, yScale(Number(item[dataKey]))])

  const line = d3Shape
    .line()
    .defined(([, y]) => Number.isFinite(y))
    .curve(curve)

  const path = line(points)
  if (path === null) return null
  return (
    <React.Fragment>
      <Path transform={`translate(${bandwidth / 2}, 0)`} d={path} options={options} />
      <CircleSeries {...props} />
    </React.Fragment>
  )
}

LineSeries.displayName = 'LineSeries'

export default LineSeries
