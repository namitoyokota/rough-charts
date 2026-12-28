import * as React from 'react'
import { Scale } from './baseTypes'

export const isNil = (x: unknown): x is null | undefined => x == null

export const isFunction = (x: unknown): x is (...args: never[]) => unknown =>
  typeof x === 'function'

// A custom band domain can omit rows. Preserve the original render-child index.
export function scaleRows<T>(rows: T[], key: keyof T, scale: Scale) {
  return rows.flatMap((item, index) => {
    const x = 'bandwidth' in scale ? scale(item[key]) : scale(Number(item[key]))
    return x === undefined ? [] : [{ item, index, x }]
  })
}

export const getBandWidth = (scale: Scale) => {
  const ticks = 'ticks' in scale ? scale.ticks() : scale.domain()
  if (ticks.length <= 1) {
    const [low, high] = scale.range()
    return Math.abs(high - low)
  }
  const first = scale(ticks[0])
  const second = scale(ticks[1])
  return first === undefined || second === undefined ? 0 : Math.abs(second - first)
}

export const processTooltipHandlers = (
  child: React.ReactNode,
  handlers: Record<string, (e: MouseEvent) => void>,
) => {
  if (!React.isValidElement<typeof handlers>(child)) {
    return null
  }
  const additionalProps = Object.entries(handlers).reduce<typeof handlers>(
    (acc, [handlerName, f]) => {
      if (child.props[handlerName]) {
        acc[handlerName] = (e) => {
          f(e)
          child.props[handlerName](e)
        }
      } else {
        acc[handlerName] = f
      }
      return acc
    },
    {},
  )
  return React.cloneElement(child, additionalProps)
}
