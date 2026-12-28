// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { StrictMode } from 'react'
import { RoughProvider, Rectangle } from 'react-roughjs'
import { ChartProvider, BarSeries, XAxis, Tooltip } from '../src'

afterEach(cleanup)

it('reports missing providers at the point of use', () => {
  expect(() => render(<XAxis dataKey="name" />)).toThrow(/ChartProvider/)
  expect(() =>
    render(
      <svg>
        <Rectangle />
      </svg>,
    ),
  ).toThrow(/RoughProvider/)
})

it('uses partial margins to position bars and recomputes geometry on prop changes', () => {
  function chart(width: number) {
    return (
      <ChartProvider
        title="Example"
        width={width}
        height={160}
        margin={{ left: 0 }}
        data={[
          { name: 'A', value: 10 },
          { name: 'B', value: 20 },
        ]}
      >
        <XAxis dataKey="name" />
        <BarSeries dataKey="value">
          {(_, shape, index) => (
            <rect
              data-testid={'bar-' + index}
              x={shape.x}
              width={shape.width}
              height={shape.height}
              y={shape.y}
            />
          )}
        </BarSeries>
      </ChartProvider>
    )
  }
  const { rerender } = render(chart(210))
  const first = screen.getByTestId('bar-0')
  expect(first.closest('g')?.getAttribute('transform')).toBe('translate(0, 10)')
  expect(['x', 'y', 'width', 'height'].map((key) => first.getAttribute(key))).toEqual([
    '10',
    '50',
    '80',
    '50',
  ])
  rerender(chart(410))
  expect(first.getAttribute('width')).toBe('160')
  expect(screen.getByTestId('bar-1').getAttribute('x')).toBe('220')
})

it('replaces native listeners independently of geometry and cleans up retained nodes', () => {
  const old = vi.fn()
  const current = vi.fn()
  function shape(click: () => void, width: number) {
    return (
      <StrictMode>
        <svg>
          <RoughProvider>
            <Rectangle aria-label="Pick" width={width} height={20} onClick={click} />
          </RoughProvider>
        </svg>
      </StrictMode>
    )
  }
  const { rerender, unmount } = render(shape(old, 20))
  const group = screen.getByRole('button', { name: 'Pick' })
  const drawing = group.firstChild
  fireEvent.click(group)
  rerender(shape(current, 20))
  expect(group.firstChild).toBe(drawing)
  fireEvent.click(group)
  expect(old).toHaveBeenCalledTimes(1)
  expect(current).toHaveBeenCalledTimes(1)
  rerender(shape(current, 30))
  expect(group.firstChild).not.toBe(drawing)
  expect(group.childElementCount).toBe(2)
  unmount()
  fireEvent.click(group)
  expect(group.childElementCount).toBe(0)
  expect(current).toHaveBeenCalledTimes(1)
})

it('portals the active row into the document and removes it on dismissal and unmount', () => {
  const { container, unmount } = render(
    <ChartProvider width={300} height={200} data={[{ name: 'A', value: 23 }]}>
      <XAxis dataKey="name" />
      <BarSeries dataKey="value" />
      <Tooltip<{ name: string; value: number }>>{(row) => row.name + ' = ' + row.value}</Tooltip>
    </ChartProvider>,
  )
  const mark = screen.getByRole('img', { name: 'A value: 23' })
  fireEvent.mouseOver(mark)
  const tip = screen.getByRole('tooltip')
  expect(container.contains(tip)).toBe(false)
  expect(tip.textContent).toBe('A = 23')
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(screen.queryByRole('tooltip')).toBeNull()
  fireEvent.focus(mark)
  expect(screen.getByRole('tooltip')).toBeTruthy()
  unmount()
  expect(screen.queryByRole('tooltip')).toBeNull()
})
