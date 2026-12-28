import { extent } from 'd3-array'
import * as React from 'react'
import * as d3Scale from 'd3-scale'
import {
  ChartContext, ChartContextArgument, ChartContextReturn,
  DataKey, ScaleData,
} from '../ChartContext'
import { isNil } from '../utils'

const getDomain = (values: number[]) => {
  const [min, max] = extent(values)
  return [Math.min(0, min ?? 0), max ?? 0]
}

export function useChartContext<T extends object>(
  props: ChartContextArgument<T>,
  scaleKeyName?: DataKey,
):
  ChartContextReturn<T> & {
    contentHeight: number, contentWidth: number
  } {
  const value = React.useContext<ChartContextReturn<T> | null>(ChartContext)
  if (value === null) {
    throw Error('Chart Components must be wrapped inside <ChartProvider>!')
  }
  const {
    data, contentWidth, contentHeight,
    setScaleData, scaleData,
  } = value
  const {
    userXScale, userYScale, internalXScale, internalYScale,
  } = scaleData
  const { dataKey } = props as any
  React.useEffect(() => {
    if (!scaleKeyName) {
      return
    }

    if (scaleKeyName === 'xDataKey') {
      if (userXScale) {
        userXScale.range([0, contentWidth])
        setScaleData(prev => ({
          ...prev,
          xScale: userXScale,
          xDataKey: dataKey,
        }))
        return
      }
      const values = data.map(d => Reflect.get(d, dataKey))
      internalXScale.range([0, contentWidth])

      internalXScale.domain(values)

      setScaleData(prev => ({
        ...prev,
        [scaleKeyName]: dataKey,
        xScale: internalXScale,
      }))
    }
    if ((scaleKeyName === 'yDataKey') && dataKey) {
      if (userYScale) {
        userYScale.range([0, contentHeight])
        setScaleData(prev => ({
          ...prev,
          yScale: userYScale,
          yDataKey: dataKey,
        }))
      } else {
        const values = data.map(d => Number(Reflect.get(d, dataKey)))
        internalYScale.range([0, contentHeight])
        const domain = getDomain(values)
        internalYScale.domain(domain)
        setScaleData(prev => ({
          ...prev,
          [scaleKeyName]: dataKey,
          yScale: internalYScale,
        }))
      }
    }
    const getSeriesScaleData = (prev: ScaleData<T>) => {
      const {
        yDataKey,
      } = prev
      const prevDataKeys = prev[scaleKeyName] as string[]
      const newDataKeys = prevDataKeys.indexOf(dataKey) > -1
        ? prevDataKeys
        : [...prevDataKeys, dataKey]
      const newScaleData = {
        ...prev,
        [scaleKeyName]: newDataKeys,
      }
      const {
        barDataKeys, lineDataKeys, circleDataKeys, areaDataKeys,
      } = newScaleData

      // TODO xScale
      if (userYScale) {
        userYScale.range([contentHeight, 0])
        newScaleData.yScale = userYScale
      } else {
        const keys = new Set([...lineDataKeys, ...barDataKeys, ...circleDataKeys])
        const nonStackedValues = Array.from(keys).flatMap(key => data.map(item => Number(item[key])))

        const areaValues = data.map(
          d => areaDataKeys.reduce((sum, key) => sum + Number(d[key]), 0),
        )


        const values = yDataKey
          ? data.map(d => Number(d[yDataKey]))
          : [...nonStackedValues, ...areaValues]

        const domain = getDomain(values)
        internalYScale.domain(domain)
        internalYScale.range([contentHeight, 0])
        newScaleData.yScale = internalYScale
      }
      return newScaleData
    }

    if (scaleKeyName === 'barDataKeys') {
      setScaleData((prev) => {
        const newScaleData = getSeriesScaleData(prev)

        const barScale = d3Scale
          .scaleBand()
          .domain(newScaleData[scaleKeyName] as string[])

        newScaleData.barScale = barScale
        return newScaleData
      })
    }
    if (
      (scaleKeyName === 'lineDataKeys')
      || (scaleKeyName === 'circleDataKeys')
      || (scaleKeyName === 'areaDataKeys')
    ) {
      setScaleData(prev => getSeriesScaleData(prev))
    }
  }, [scaleKeyName, dataKey, contentHeight, contentWidth, data])
  const margin = {
    ...value.margin,
  }
  const { width } = value
  const { height } = value
  return {
    ...value,
    width,
    height,
    contentWidth: width - margin.left - margin.right,
    contentHeight: height - margin.top - margin.bottom,
    options: {
      ...(value.options),
      ...(props.options || {}),
    },
    margin,
    data: !isNil(props.data) ? props.data : value.data,
    scaleData: value.scaleData,
    setScaleData: value.setScaleData,
  }
}
