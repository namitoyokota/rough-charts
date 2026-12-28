import * as React from 'react'
import { Rectangle, type RectangleProps } from 'react-roughjs'
import { useChartContext } from '../hooks/useChartContext'
import type { BaseChartComponentProps, Row } from '../baseTypes'
import { getBandWidth, processTooltipHandlers, scaleRows } from '../utils'
import { useTooltipGenerator } from '../hooks/useTooltipGenerator'

export interface BarSeriesProps<T extends object = Row> extends BaseChartComponentProps<T> {
  dataKey: keyof T & string
  children?: (item: T, props: RectangleProps, index: number) => React.JSX.Element
}
export function BarSeries<T extends object = Row>(props: BarSeriesProps<T>) {
  const { dataKey, children } = props
  const { data, options, scaleData } = useChartContext(props, 'barDataKeys')
  const { xScale, xDataKey, yScale, barDataKeys, baseline } = scaleData
  const { generateHandlers } = useTooltipGenerator()
  const slot = barDataKeys.indexOf(dataKey)
  if (!xDataKey || slot < 0) return null
  const rows = scaleRows(data, xDataKey, xScale)
  const band =
    'bandwidth' in xScale
      ? getBandWidth(xScale)
      : Math.abs(xScale.range()[1] - xScale.range()[0]) / Math.max(1, rows.length)
  const width = (band * 0.8) / barDataKeys.length
  return (
    <>
      {rows.map(({ item, index, x }) => {
        const y = yScale(Number(item[dataKey]))
        if (!Number.isFinite(y)) return null
        const shape = {
          x: x + ('bandwidth' in xScale ? 0.1 : -0.4) * band + slot * width,
          y: Math.min(y, baseline),
          width,
          height: Math.abs(y - baseline),
          options: { fill: 'black', ...options },
        }
        const handlers = generateHandlers(
          item,
          { name: dataKey, value: String(item[dataKey]) },
          `${item[xDataKey]} ${dataKey}: ${item[dataKey]}`,
        )
        return children ? (
          processTooltipHandlers(children(item as T, shape, index), handlers, index)
        ) : (
          <Rectangle key={index} {...shape} {...handlers} />
        )
      })}
    </>
  )
}
BarSeries.displayName = 'BarSeries'
export default BarSeries
