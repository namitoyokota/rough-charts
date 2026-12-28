import type rough from 'roughjs'

export type RoughSVG = ReturnType<typeof rough.svg>
export type RoughConfig = NonNullable<Parameters<typeof rough.svg>[1]>
type Options = NonNullable<RoughConfig['options']>

export type Point = [number, number]
export type fillStyleType =
  'hachure' | 'solid' | 'zigzag' | 'cross-hatch' | 'dots' | 'sunburst' | 'dashed' | 'zigzag-line'

export interface RoughOptions extends Options {
  fillStyle?: fillStyleType
}
export interface Handlers {
  onClick?: (e: MouseEvent) => void
  onMouseOver?: (e: MouseEvent) => void
  onMouseOut?: (e: MouseEvent) => void
  onMouseMove?: (e: MouseEvent) => void
}
export interface BaseOptions extends Handlers {
  'aria-label'?: string
  onFocus?: React.FocusEventHandler<SVGGElement>
  onBlur?: React.FocusEventHandler<SVGGElement>
  onKeyDown?: React.KeyboardEventHandler<SVGGElement>
  onPointerDown?: React.PointerEventHandler<SVGGElement>
  options?: RoughOptions
  transform?: string
  opacity?: number
  cursor?: string
  strokeDasharray?: string
}
