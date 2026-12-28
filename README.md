# Rough Charts

**Rough Charts** is a responsive React chart library with a hand-drawn style.

## Demo

<p align="center">
  <img src="./img/screenshot1.png" width="48%" alt="Rough Charts line chart" />
  <img src="./img/screenshot2.png" width="48%" alt="Rough Charts bar chart" />
</p>

View the [live demo](https://namitoyokota.github.io/rough-charts/). To explore the examples in this checkout, run `pnpm install --frozen-lockfile` and `pnpm storybook`, then open the [local Storybook guide](http://localhost:6006/?path=/docs/roughcharts--docs).

## Features

- Responsive
- Composable chart components
- Custom shapes
- Written in TypeScript

## Installation

```shell
npm i rough-charts
```

or

```shell
yarn add rough-charts
```

## Usage

```tsx
import {
  ChartProvider,
  LineSeries,
  Tooltip,
  XAxis,
  YAxis,
} from 'rough-charts';

const data = [
  { name: 'A', value: 30 },
  { name: 'B', value: 90 },
  { name: 'C', value: 50 },
];

export function App() {
  return (
    <ChartProvider height={400} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <LineSeries dataKey="value" />
      <Tooltip />
    </ChartProvider>
  );
}
```

## Font

Use a hand-drawn font for the chart text:

```html
<link href="https://fonts.googleapis.com/css?family=Patrick+Hand&display=swap" rel="stylesheet" />

<style>
  * {
    font-family: 'Patrick Hand', cursive;
  }
</style>
```

## Credits

Built with [D3](https://github.com/d3) and [Rough.js](https://github.com/pshihn/rough).

## License

[MIT](https://github.com/namitoyokota/rough-charts/blob/master/LICENSE)
