// Read the declared default explicitly. NodeNext can otherwise infer the CJS namespace.
type RoughFactory = (typeof import('roughjs'))['default']

export type RoughSVG = ReturnType<RoughFactory['svg']>
export type RoughConfig = NonNullable<Parameters<RoughFactory['svg']>[1]>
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
