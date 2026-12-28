import { extent } from 'd3-array'
import { scaleBand, scaleLinear } from 'd3-scale'
import { rowsOf, type ChartContextArgument, type Registration, type DataKey } from './ChartContext'

export function chartScales(
  entries: Registration[],
  props: ChartContextArgument,
  width: number,
  height: number,
) {
  const keys = (kind: DataKey) => [
    ...new Set(entries.filter((e) => e.kind === kind).map((e) => e.key)),
  ]
  const [xDataKey] = keys('xDataKey')
  const [yDataKey] = keys('yDataKey')
  const barDataKeys = keys('barDataKeys')
  const areaDataKeys = keys('areaDataKeys')
  const data = rowsOf(props.data ?? [])
  const axisData = entries.find((e) => e.kind === 'xDataKey')?.data
  const domainRows = axisData
    ? rowsOf(axisData)
    : data.length
      ? data
      : entries.flatMap((e) => rowsOf(e.data ?? []))
  const xScale =
    props.xScale?.copy() ??
    scaleBand<string>().domain(xDataKey ? domainRows.map((row) => String(row[xDataKey])) : [])
  xScale.range([0, width])

  const values: number[] = [0]
  for (const entry of entries) {
    if (entry.kind === 'xDataKey' || entry.kind === 'areaDataKeys') continue
    if (yDataKey && entry.kind !== 'yDataKey') continue
    for (const row of rowsOf(entry.data ?? data)) values.push(Number(row[entry.key]))
  }
  if (!yDataKey) {
    const totals: number[] = []
    for (const key of areaDataKeys) {
      const rows = rowsOf(
        entries.find((e) => e.kind === 'areaDataKeys' && e.key === key)?.data ?? data,
      )
      rows.forEach((row, index) => {
        totals[index] = (totals[index] ?? 0) + Number(row[key])
        values.push(totals[index])
      })
    }
  }
  const [min = 0, max = 0] = extent(values.filter(Number.isFinite))
  const yScale = props.yScale?.copy() ?? scaleLinear().domain([min, max === min ? 1 : max])
  yScale.range([height, 0])
  const domain = yScale.domain()
  // Clamp the zero baseline to the nearest edge for a custom domain excluding zero.
  const baseline = yScale(Math.max(Math.min(...domain), Math.min(0, Math.max(...domain))))
  return { xDataKey, xScale, yScale, barDataKeys, areaDataKeys, baseline }
}
