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
  onClick?: (e: MouseEvent) => any
  onMouseOver?: (e: MouseEvent) => any
  onMouseOut?: (e: MouseEvent) => any
  onMouseMove?: (e: MouseEvent) => any
}
export interface BaseOptions extends Handlers {
  options?: RoughOptions
  transform?: string
  opacity?: number
  cursor?: string
  strokeDasharray?: string
}
