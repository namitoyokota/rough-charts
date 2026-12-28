import type { RoughOptions } from 'react-roughjs'
import type { ScaleBand, ScaleLinear, ScaleTime } from 'd3-scale'
import type { CurveFactory, CurveFactoryLineOnly } from 'd3-shape'
import type { ChartContextArgument } from './ChartContext'

export type Row = Record<string, unknown>
export type Scale =
  ScaleBand<string> | ScaleBand<number> | ScaleLinear<number, number> | ScaleTime<number, number>
export interface BaseChartProps extends ChartContextArgument {
  children?: React.ReactNode
}
export interface BaseChartComponentProps<T extends object = object> {
  data?: T[]
  options?: RoughOptions
}
export type Curve = CurveFactory | CurveFactoryLineOnly
