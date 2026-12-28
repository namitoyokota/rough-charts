/* eslint-disable react/no-array-index-key */
import * as React from 'react'
import * as d3Shape from 'd3-shape'
import { Path, CircleProps, Circle } from 'react-roughjs'
import { BaseChartComponentProps } from '../baseTypes'
import { useChartContext } from '../hooks/useChartContext'
import { scaleRows, getBandWidth, isFunction, processTooltipHandlers } from '../utils'
import { useTooltipGenerator } from '../hooks/useTooltipGenerator'


export interface AreaSeriesProps<T extends object> extends BaseChartComponentProps {
  dataKey: keyof T
  curve?: d3Shape.CurveFactory
  padding?: number
  /** For rendering customized vertex */
  children?: (item: T, props: CircleProps, index: number) => React.ReactNode
}


export const AreaSeries = <T extends object>(props: AreaSeriesProps<T>) => { // eslint-disable-line
  const {
    scaleData, data, options,
  } = useChartContext(props, 'areaDataKeys')
  const {
    xScale, yScale, xDataKey, areaDataKeys,
  } = scaleData
  const {
    dataKey, curve = d3Shape.curveCardinal.tension(0.5), children, padding = 6,
  } = props
  const { generateHandlers } = useTooltipGenerator(props as any)

  if (!xScale || !yScale || !dataKey || !xDataKey) {
    return null
  }
  const areaKeyIndex = areaDataKeys.indexOf(dataKey)
  const calculateY = (d: Record<PropertyKey, number>) => {
    if (areaKeyIndex === 0) {
      return {
        y0: yScale(yScale.domain()[0]),
        y1: yScale(d[dataKey]),
      }
    }
    const sum = (keys: PropertyKey[]) => keys.reduce<number>((acc, key) => acc + d[key], 0)
    return {
      y0: yScale(sum(areaDataKeys.slice(0, areaKeyIndex))) - padding,
      y1: yScale(sum(areaDataKeys.slice(0, areaKeyIndex + 1))),
    }
  }
  const bandwidth = getBandWidth(xScale)
  const rows = scaleRows(data, xDataKey, xScale)
  interface Position {
    x: number
    y0: number
    y1: number
  }
  const positions: Position[] = rows.map(({ item, x }) => {
    const { y0, y1 } = calculateY(item)
    return {
      x,
      y0,
      y1,
    }
  })
  const area = d3Shape.area<Position>()
    .x(d => d.x)
    .y1(d => d.y1)
    .y0(d => d.y0)
    .curve(curve)
  const areaPath = area(positions)
  if (areaPath === null) return null
  return (
    <React.Fragment>
      <Path
        transform={`translate(${bandwidth / 2}, 0)`}
        d={areaPath}
        options={{
          fill: options.stroke,
          ...options,
        }}
      />
      {positions.map(({ x, y1 }, index) => {
        const childProps: CircleProps = {
          x: x + bandwidth / 2,
          y: y1,
          diameter: 12,
          options: {
            fill: options.fill || options.stroke,
            strokeWidth: 2,
            fillStyle: 'solid',
            stroke: 'white',
          },
        }
        const { item, index: rowIndex } = rows[index]
        const handlers = generateHandlers(item, {
          name: `${item[xDataKey]} ${String(dataKey)}`,
          value: `${item[dataKey]}`,
        })
        if (isFunction(children)) {
          return processTooltipHandlers(children(item, childProps, rowIndex), handlers)
        }
        return (
          <Circle
            key={index}
            {...childProps}
            {...handlers}
          />
        )
      })}
    </React.Fragment>
  )
}

AreaSeries.displayName = 'LineSeries'


export default AreaSeries
