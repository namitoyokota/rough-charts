import { useChartContext } from './useChartContext'
import type { RectangleProps } from 'react-roughjs'

export type MarkHandlers = Required<
  Pick<
    RectangleProps,
    | 'aria-label'
    | 'onMouseOver'
    | 'onMouseOut'
    | 'onMouseMove'
    | 'onBlur'
    | 'onFocus'
    | 'onPointerDown'
  >
>

export function useTooltipGenerator() {
  const { setTooltipData } = useChartContext({})
  const dismiss = () => setTooltipData(null)
  function generateHandlers(
    activeItem: object,
    content: { name: string; value: string },
    label?: string,
  ): MarkHandlers {
    const show = (target: Element, x: number, y: number) =>
      setTooltipData({ ...content, activeItem, target, x, y })
    const hover = (event: MouseEvent) => {
      if (event.currentTarget instanceof Element)
        show(event.currentTarget, event.pageX, event.pageY)
    }
    return {
      'aria-label': label ?? `${content.name}: ${content.value}`,
      onMouseOver: hover,
      onMouseMove: hover,
      onMouseOut: dismiss,
      onFocus: (event: React.FocusEvent<SVGGElement>) => {
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
        show(
          event.currentTarget,
          left + width / 2 + window.scrollX,
          top + height / 2 + window.scrollY,
        )
      },
      onBlur: dismiss,
      onPointerDown: (event: React.PointerEvent<SVGGElement>) => {
        if (event.pointerType === 'touch') show(event.currentTarget, event.pageX, event.pageY)
      },
    }
  }
  return { generateHandlers }
}
