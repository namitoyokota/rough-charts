import * as React from 'react'
import { Circle, CircleProps } from 'react-roughjs'
import { type Row, BaseChartComponentProps } from '../baseTypes'
import { useChartContext } from '../hooks/useChartContext'
import { scaleRows, getBandWidth, isFunction, processTooltipHandlers } from '../utils'
import { useTooltipGenerator } from '../hooks/useTooltipGenerator'

export interface CircleSeriesProps<T extends object = Row> extends BaseChartComponentProps<T> {
  dataKey: keyof T & string
  children?: (item: T, props: CircleProps, index: number) => React.ReactNode
}

export const CircleSeries = <T extends object = Row>(props: CircleSeriesProps<T>) => {
  const { scaleData, data, options } = useChartContext(props, 'circleDataKeys')
  const { xScale, yScale, xDataKey } = scaleData
  const { dataKey } = props
  const { generateHandlers } = useTooltipGenerator()
  if (!xScale || !yScale || !dataKey || !xDataKey) {
    return null
  }

  const bandwidth = getBandWidth(xScale)
  const rows = scaleRows(data, xDataKey, xScale)
  const points: [number, number][] = rows.map(({ item, x }) => [x, yScale(Number(item[dataKey]))])
  const { children } = props
  return (
    <React.Fragment>
      {points.map(([x, y], index) => {
        if (!Number.isFinite(y)) return null
        const childProps: CircleProps = {
          x: x + bandwidth / 2,
          y,
          diameter: 10,
          options: {
            ...options,
          },
        }
        const { item, index: rowIndex } = rows[index]
        const handlers = generateHandlers(item, {
          name: `${item[xDataKey]} ${String(dataKey)}`,
          value: `${item[dataKey]}`,
        })
        if (isFunction(children)) {
          return processTooltipHandlers(
            children(item as T, childProps, rowIndex),
            handlers,
            rowIndex,
          )
        }
        return <Circle key={index} {...childProps} {...handlers} />
      })}
    </React.Fragment>
  )
}

CircleSeries.displayName = 'CircleSeries'

export default CircleSeries
