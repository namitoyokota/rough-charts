import * as React from 'react'
import { RoughProvider } from 'react-roughjs'
import {
  ChartContext,
  type ChartContextArgument,
  type Registration,
  type TooltipData,
} from '../ChartContext'
import { chartScales } from '../scales'

export interface ChartProviderProps extends ChartContextArgument {
  children?: React.ReactNode
  viewBox?: string
  title?: string
  description?: string
  'aria-label'?: string
}

export function ChartProvider(props: ChartProviderProps) {
  const {
    children,
    width: fixedWidth,
    height: fixedHeight,
    options,
    description,
    title,
    viewBox,
  } = props
  const { top = 10, right = 10, bottom = 50, left = 50 } = props.margin ?? {}
  const id = React.useId()
  const ref = React.useRef<SVGSVGElement>(null)
  const [size, setSize] = React.useState({ width: 0, height: 0 })
  const [entries, setEntries] = React.useState<Registration[]>([])
  const [tooltipData, setTooltipData] = React.useState<TooltipData | null>(null)
  const register = React.useCallback((entry: Registration) => {
    setEntries((prev) => [...prev, entry])
    return () => setEntries((prev) => prev.filter((e) => e !== entry))
  }, [])
  React.useLayoutEffect(() => {
    const parent = ref.current?.parentElement
    if (!parent || (fixedWidth !== undefined && fixedHeight !== undefined)) return
    const measure = () => {
      const { width, height } = parent.getBoundingClientRect()
      setSize((prev) => (prev.width === width && prev.height === height ? prev : { width, height }))
    }
    measure()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(parent)
    return () => observer.disconnect()
  }, [fixedWidth, fixedHeight])
  const width = Math.max(0, fixedWidth ?? size.width)
  const height = Math.max(0, fixedHeight ?? size.height)
  const contentWidth = Math.max(0, width - left - right)
  const contentHeight = Math.max(0, height - top - bottom)
  const { data, xScale, yScale } = props
  const scaleData = React.useMemo(
    () => chartScales(entries, { data, xScale, yScale }, contentWidth, contentHeight),
    [entries, data, xScale, yScale, contentWidth, contentHeight],
  )
  React.useEffect(() => {
    setTooltipData(null)
  }, [scaleData])
  return (
    <ChartContext.Provider
      value={{
        data: props.data ?? [],
        options: options ?? {},
        contentWidth,
        contentHeight,
        scaleData,
        register,
        tooltipData,
        setTooltipData,
      }}
    >
      <svg
        ref={ref}
        width={width}
        height={height}
        viewBox={viewBox}
        role="group"
        aria-label={props['aria-label'] ?? title ?? 'Chart'}
        aria-describedby={description ? id : undefined}
      >
        {title && <title>{title}</title>}
        {description && <desc id={id}>{description}</desc>}
        <RoughProvider transform={`translate(${left}, ${top})`} config={{ options }}>
          {contentWidth > 0 && contentHeight > 0 && children}
        </RoughProvider>
      </svg>
    </ChartContext.Provider>
  )
}
export default ChartProvider
