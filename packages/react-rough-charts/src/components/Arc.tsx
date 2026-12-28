import * as React from 'react'
import { Path, PathProps } from 'react-roughjs'
import * as d3Shape from 'd3-shape'

export interface ArcProps extends Omit<PathProps, 'd'> {
  innerRadius?: number
  outerRadius?: number
  startAngle?: number
  endAngle?: number
  padAngle?: number
  cx?: number
  cy?: number
}

export const Arc: React.FC<ArcProps> = (props) => {
  const {
    innerRadius = 0, outerRadius = 0,
    startAngle = 0, endAngle = 0, padAngle = 0, options,
    cx = 0, cy = 0, ...rest
  } = props
  const a = d3Shape.arc()
  const d = a({
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    padAngle,
  })
  if (d === null) return null
  return (
    <Path
      d={d}
      transform={`translate(${cx}, ${cy})`}
      options={options}
      {...rest}
    />
  )
}

Arc.displayName = 'RcArc'

export default Arc
