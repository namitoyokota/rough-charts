import * as React from 'react'
import { ChartContext, rowsOf, type DataKey } from '../ChartContext'
import type { BaseChartComponentProps } from '../baseTypes'

export function useChartContext(
  props: BaseChartComponentProps & { dataKey?: string },
  kind?: DataKey,
) {
  const value = React.useContext(ChartContext)
  const register = value?.register
  const { dataKey, data } = props
  React.useLayoutEffect(() => {
    if (register && kind && dataKey) return register({ kind, key: dataKey, data })
  }, [register, kind, dataKey, data])
  if (!value) throw Error('Chart Components must be wrapped inside <ChartProvider>!')
  return {
    ...value,
    options: { ...value.options, ...props.options },
    data: rowsOf(data ?? value.data),
  }
}
