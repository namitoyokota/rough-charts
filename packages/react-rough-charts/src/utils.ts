import * as React from 'react'
import type { Scale, Row } from './baseTypes'
import type { MarkHandlers } from './hooks/useTooltipGenerator'

export const isNil = (x: unknown): x is null | undefined => x == null
export const isFunction = (x: unknown): x is (...args: never[]) => unknown =>
  typeof x === 'function'

export function xPosition(scale: Scale, value: unknown) {
  if ('bandwidth' in scale) {
    // D3 band scales require the original domain primitive, including numeric categories.
    const lookup = scale as (category: string | number) => number | undefined
    return lookup(typeof scale.domain()[0] === 'number' ? Number(value) : String(value))
  }
  return scale(Number(value))
}

export function scaleRows(rows: Row[], key: string, scale: Scale) {
  return rows.flatMap((item, index) => {
    const x = xPosition(scale, item[key])
    return x === undefined || !Number.isFinite(x) ? [] : [{ item, index, x }]
  })
}

export const getBandWidth = (scale: Scale) => ('bandwidth' in scale ? scale.bandwidth() : 0)

export function processTooltipHandlers(
  child: React.ReactNode,
  handlers: MarkHandlers,
  index: number,
) {
  if (!React.isValidElement<Partial<MarkHandlers>>(child)) return null
  const props = child.props
  return React.cloneElement(child, {
    key: child.key ?? index,
    'aria-label': props['aria-label'] ?? handlers['aria-label'],
    onMouseOver: (e) => {
      handlers.onMouseOver(e)
      props.onMouseOver?.(e)
    },
    onMouseMove: (e) => {
      handlers.onMouseMove(e)
      props.onMouseMove?.(e)
    },
    onMouseOut: (e) => {
      handlers.onMouseOut(e)
      props.onMouseOut?.(e)
    },
    onFocus: (e) => {
      handlers.onFocus(e)
      props.onFocus?.(e)
    },
    onBlur: (e) => {
      handlers.onBlur(e)
      props.onBlur?.(e)
    },
    onPointerDown: (e) => {
      handlers.onPointerDown(e)
      props.onPointerDown?.(e)
    },
  })
}
