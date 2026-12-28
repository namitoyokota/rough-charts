import assert from 'node:assert/strict'
import * as charts from 'rough-charts'
import * as drawing from 'react-roughjs'

const options: drawing.RoughOptions = { seed: 42 }
const props: charts.ChartProviderProps = { width: 400, height: 240, options }
assert.equal(props.options, options)
assert.equal(charts.Circle, drawing.Circle)
assert.equal(charts.Rectangle, drawing.Rectangle)
assert.equal(typeof charts.ChartProvider, 'function')
assert.equal(typeof drawing.RoughProvider, 'function')

// Check every named runtime export in both the .mts and the generated .cts fixture.
function checkExports(pkg: object, names: string[]) {
  assert.deepEqual(
    Object.keys(pkg)
      .filter((key) => key !== 'default')
      .sort(),
    names.sort(),
  )
}
checkExports(charts, [
  'Arc',
  'ArcSeries',
  'AreaSeries',
  'BarSeries',
  'ChartProvider',
  'Circle',
  'CircleSeries',
  'LineSeries',
  'Rectangle',
  'Tooltip',
  'XAxis',
  'Y0',
  'YAxis',
])
checkExports(drawing, [
  'Arc',
  'Circle',
  'Context',
  'Curve',
  'Ellipse',
  'Line',
  'LinearPath',
  'Path',
  'Polygon',
  'Rectangle',
  'RoughProvider',
])
