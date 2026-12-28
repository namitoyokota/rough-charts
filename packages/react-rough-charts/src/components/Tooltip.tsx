import * as React from 'react'
import { createPortal } from 'react-dom'
import { RoughProvider, Rectangle } from 'react-roughjs'
import type { BaseChartComponentProps, Row } from '../baseTypes'
import { useChartContext } from '../hooks/useChartContext'

export interface TooltipProps<T = Row> extends Omit<BaseChartComponentProps, 'data'> {
  width?: number
  height?: number
  fontSize?: number
  children?: (activeItem: T) => React.ReactNode
}

const shorten = (text: string, length: number) =>
  text.length > length ? text.slice(0, length) + '...' : text

export function Tooltip<T extends object = Row>(props: TooltipProps<T>) {
  const { height = 40, fontSize = 16, children } = props
  const { tooltipData: tip, setTooltipData, options } = useChartContext(props)
  const [measured, setMeasured] = React.useState(120)
  const width = props.width ?? measured
  const textRef = React.useRef<SVGTextElement>(null)
  const content =
    tip &&
    (children
      ? children(tip.activeItem as T)
      : `${shorten(tip.name, 20)}: ${shorten(tip.value, 5)}`)
  React.useLayoutEffect(() => {
    const node = textRef.current
    if (node?.getBBox && props.width === undefined) setMeasured(node.getBBox().width + 30)
  }, [content, props.width, fontSize])
  const target = tip?.target
  React.useEffect(() => {
    if (!target) return
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTooltipData(null)
    }
    const outside = (e: PointerEvent) => {
      if (e.target instanceof Node && !target.contains(e.target)) setTooltipData(null)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside, true)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside, true)
    }
  }, [target, setTooltipData])
  if (!tip || typeof document === 'undefined' || !document.body) return null
  const { x, y } = tip
  const left =
    x + width + 20 > window.innerWidth + window.scrollX ? Math.max(0, x - width - 20) : x + 20
  return createPortal(
    <div
      role="tooltip"
      style={{ position: 'absolute', left, top: y - height / 2, pointerEvents: 'none' }}
    >
      <svg width={width + 4} height={height + 4}>
        <RoughProvider transform="translate(2, 2)">
          <Rectangle
            width={width}
            height={height}
            options={{ fill: 'white', fillStyle: 'solid', strokeWidth: 2, ...options }}
          />
          {typeof content === 'string' ? (
            <text
              ref={textRef}
              textAnchor="middle"
              fill="black"
              x={width / 2}
              y={height / 2 + fontSize / 3}
              fontSize={fontSize}
            >
              {content}
            </text>
          ) : (
            content
          )}
        </RoughProvider>
      </svg>
    </div>,
    document.body,
  )
}
export default Tooltip
