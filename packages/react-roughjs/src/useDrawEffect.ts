import * as React from 'react'
import type { RoughSVG, BaseOptions } from './baseTypes'
import { useShallowEqual } from './useShallowEqual'
import { Context } from './components/Context'

type DrawFunction =
  'line' | 'rectangle' | 'ellipse' | 'circle' | 'linearPath' | 'polygon' | 'arc' | 'curve' | 'path'

export function useDrawEffect<T extends DrawFunction>(
  method: T,
  args: Parameters<RoughSVG[T]>,
  props: BaseOptions,
) {
  const context = React.useContext(Context)
  const group = React.useRef<SVGGElement>(null)
  const geometry = useShallowEqual(args)
  const {
    transform,
    opacity,
    strokeDasharray,
    cursor,
    onClick,
    onMouseOver,
    onMouseOut,
    onMouseMove,
    onFocus,
    onBlur,
    onPointerDown,
    onKeyDown,
    'aria-label': label,
  } = props
  const interactive = Boolean(
    onClick || onMouseOver || onMouseOut || onMouseMove || onFocus || onPointerDown || onKeyDown,
  )
  React.useLayoutEffect(() => {
    const host = group.current
    if (!host || !context) return
    // Every method takes its own geometry tuple and an optional final options object.
    const draw = context.rough[method].bind(context.rough) as (
      ...params: typeof geometry
    ) => SVGGElement
    const visible = draw(...geometry)
    visible.setAttribute('aria-hidden', 'true')
    visible.setAttribute('pointer-events', 'none')
    host.append(visible)
    if (interactive) {
      const hitArgs = geometry.slice() as typeof geometry
      const options = hitArgs.at(-1)
      hitArgs[hitArgs.length - 1] = {
        ...(typeof options === 'object' ? options : {}),
        fill: method === 'path' && !props.options?.fill ? 'none' : 'black',
        fillStyle: 'solid',
        roughness: 0,
      }
      const hit = draw(...hitArgs)
      hit.setAttribute('opacity', '0')
      hit.setAttribute('aria-hidden', 'true')
      host.append(hit)
    }
    return () => host.replaceChildren()
  }, [context, method, geometry, interactive, props.options?.fill])

  // Bind to the stable group so native events keep their SVG currentTarget.
  // Changing only a handler must not regenerate the drawing.
  React.useLayoutEffect(() => {
    const host = group.current
    if (!host) return
    if (onClick) host.addEventListener('click', onClick)
    if (onMouseOver) host.addEventListener('mouseover', onMouseOver)
    if (onMouseOut) host.addEventListener('mouseout', onMouseOut)
    if (onMouseMove) host.addEventListener('mousemove', onMouseMove)
    return () => {
      if (onClick) host.removeEventListener('click', onClick)
      if (onMouseOver) host.removeEventListener('mouseover', onMouseOver)
      if (onMouseOut) host.removeEventListener('mouseout', onMouseOut)
      if (onMouseMove) host.removeEventListener('mousemove', onMouseMove)
    }
  }, [onClick, onMouseOver, onMouseOut, onMouseMove])

  if (!context) throw Error('Wrap Component inside <RoughProvider>')
  return React.createElement('g', {
    ref: group,
    transform,
    opacity,
    strokeDasharray,
    cursor,
    role: onClick ? 'button' : interactive || label ? 'img' : undefined,
    'aria-label': label ?? (interactive ? method : undefined),
    'aria-hidden': !interactive && !label ? true : undefined,
    tabIndex: interactive ? 0 : undefined,
    onFocus,
    onBlur,
    onPointerDown,
    onKeyDown: (event: React.KeyboardEvent<SVGGElement>) => {
      onKeyDown?.(event)
      if (
        onClick &&
        !event.defaultPrevented &&
        !event.repeat &&
        (event.key === 'Enter' || event.key === ' ')
      ) {
        event.preventDefault()
        event.currentTarget.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      }
    },
  })
}
