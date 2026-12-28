import * as React from 'react'
import * as d3Shape from 'd3-shape'
import { useChartContext } from '../hooks/useChartContext'
import { type Row, BaseChartComponentProps } from '../baseTypes'
import { isNil, isFunction, processTooltipHandlers } from '../utils'
import { Arc, ArcProps } from './Arc'

import { useTooltipGenerator } from '../hooks/useTooltipGenerator'

export interface ArcSeriesProps<T extends object = Row> extends BaseChartComponentProps<T> {
  dataKey: keyof T & string
  innerRadiusPercent?: number
  outerRadiusPercent?: number
  cx?: number
  cy?: number
  padAngle?: number
  startAngle?: number
  /** Default is Math.PI * 2 */
  endAngle?: number
  children?: (item: T, props: ArcProps, index: number) => React.ReactNode
}

export const ArcSeries = <T extends object = Row>(props: ArcSeriesProps<T>) => {
  const { data, options, contentHeight, contentWidth } = useChartContext(props)
  const { generateHandlers } = useTooltipGenerator()
  const {
    dataKey,
    cx,
    cy,
    innerRadiusPercent = 0,
    outerRadiusPercent = 1,
    padAngle: padAngleProp = 0,
    startAngle: startAngleProp = 0,
    endAngle: endAngleProp = Math.PI * 2,
    children,
  } = props
  const newCx = !isNil(cx) ? cx : contentWidth / 2
  const newCy = !isNil(cy) ? cy : contentHeight / 2
  const radius = Math.min(newCx, newCy)

  const values = data.map((d) => Math.max(0, Number(d[dataKey]) || 0))
  if (!values.some((value) => value > 0)) return null
  const arcs = d3Shape
    .pie()
    .startAngle(startAngleProp)
    .padAngle(padAngleProp)
    .endAngle(endAngleProp)(values)
  const arcsData = arcs.map((arc) => {
    const { startAngle, endAngle, padAngle } = arc
    return {
      innerRadius: radius * innerRadiusPercent,
      outerRadius: radius * outerRadiusPercent,
      startAngle,
      endAngle,
      padAngle,
    }
  })
  const total: number = values.reduce((acc, v) => acc + v, 0)
  return (
    <React.Fragment>
      {arcsData.map((arcProps, index) => {
        const item = data[index]
        if (!values[index]) return null
        const percent = ((values[index] / total) * 100).toPrecision(3)
        const handlers = generateHandlers(item, {
          name: `${dataKey} ${item[dataKey]}`,
          value: `${percent}%`,
        })
        const childProps: ArcProps = {
          ...arcProps,
          cx: newCx,
          cy: newCy,
          options: {
            fill: 'black',
            ...options,
          },
        }
        if (isFunction(children)) {
          return processTooltipHandlers(children(item as T, childProps, index), handlers, index)
        }
        return <Arc key={index} {...childProps} {...handlers} />
      })}
    </React.Fragment>
  )
}

ArcSeries.displayName = 'ArcSeries'

export default ArcSeries
