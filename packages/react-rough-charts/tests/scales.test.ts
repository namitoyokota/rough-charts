import { describe, expect, it } from 'vitest'
import { scaleBand, scaleLinear } from 'd3-scale'
import { chartScales } from '../src/scales'
import { scaleRows } from '../src/utils'
import type { Registration } from '../src/ChartContext'

const x: Registration = { kind: 'xDataKey', key: 'label' }
const bar: Registration = { kind: 'barDataKeys', key: 'value' }
const data = [
  { label: 'a', value: -10, other: 40 },
  { label: 'b', value: 30, other: 20 },
]
describe('chart scales', () => {
  it('deduplicates keys and maps negative values around a shared zero', () => {
    const result = chartScales([x, bar, bar], { data }, 200, 80)
    expect(result.barDataKeys).toEqual(['value'])
    expect(result.yScale.domain()).toEqual([-10, 30])
    expect(result.yScale(-10)).toBe(80)
    expect(result.yScale(30)).toBe(0)
    expect(result.baseline).toBe(60)
    expect(scaleRows(data, 'label', result.xScale).map((row) => row.x)).toEqual([0, 100])
  })
  it('stacks areas by row and retains intermediate extrema', () => {
    const result = chartScales(
      [
        { kind: 'areaDataKeys', key: 'value' },
        { kind: 'areaDataKeys', key: 'other' },
      ],
      { data },
      200,
      80,
    )
    expect(result.yScale.domain()).toEqual([-10, 50])
    expect(result.areaDataKeys).toEqual(['value', 'other'])
  })
  it('honors explicit axis data and skips omitted categories without renumbering rows', () => {
    const result = chartScales(
      [{ ...x, data: [data[1]] }, bar, { kind: 'yDataKey', key: 'other' }],
      { data },
      200,
      80,
    )
    expect(result.yScale.domain()).toEqual([0, 40])
    expect(scaleRows(data, 'label', result.xScale)).toEqual([{ item: data[1], index: 1, x: 0 }])
  })
  it('keeps numeric band categories and clamps zero to custom domain bounds', () => {
    const xScale = scaleBand<number>().domain([2, 1]).range([10, 20])
    const yScale = scaleLinear().domain([60, 20]).range([5, 10])
    const result = chartScales([x, bar], { data, xScale, yScale }, 100, 80)
    expect(scaleRows([{ label: 1 }], 'label', result.xScale)[0].x).toBe(50)
    expect(result.baseline).toBe(0)
    expect(xScale.range()).toEqual([10, 20])
    expect(yScale.range()).toEqual([5, 10])
  })
  it('returns usable domains for an empty series or nonfinite inputs', () => {
    for (const rows of [[], [{ value: NaN }, { value: Infinity }], [{ value: 0 }]]) {
      expect(chartScales([bar], { data: rows }, 100, 80).yScale.domain()).toEqual([0, 1])
    }
  })
})
