import * as React from 'react'
import type { ScaleLinear } from 'd3-scale'
import type { RoughOptions } from 'react-roughjs'
import type { Scale, Row, BaseChartComponentProps } from './baseTypes'

export interface ChartContextArgument extends BaseChartComponentProps {
  width?: number
  height?: number
  margin?: Partial<Record<'left' | 'right' | 'top' | 'bottom', number>>
  xScale?: Scale
  yScale?: ScaleLinear<number, number>
}
export interface TooltipData {
  x: number
  y: number
  name: string
  value: string
  activeItem: object
  target: Element
}
export type DataKey =
  'xDataKey' | 'yDataKey' | 'barDataKeys' | 'lineDataKeys' | 'circleDataKeys' | 'areaDataKeys'
export interface Registration {
  kind: DataKey
  key: string
  data?: object[]
}
interface ChartContextValue {
  data: object[]
  options: RoughOptions
  contentHeight: number
  contentWidth: number
  scaleData: {
    xDataKey?: string
    xScale: Scale
    yScale: ScaleLinear<number, number>
    baseline: number
    barDataKeys: string[]
    areaDataKeys: string[]
  }
  register: (entry: Registration) => () => void
  tooltipData: TooltipData | null
  setTooltipData: React.Dispatch<React.SetStateAction<TooltipData | null>>
}

export const ChartContext = React.createContext<ChartContextValue | null>(null)

// Data keys cross the context boundary independently of the provider's inferred row type.
export function rowsOf(data: object[]): Row[] {
  return data as Row[]
}
