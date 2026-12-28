import type { Meta, StoryObj } from '@storybook/react-vite'
import { BarSeries, Tooltip, Circle } from 'rough-charts'
import { Frame, chartControls, palette, type ChartArgs, type Sample } from './shared'

export default {
  title: 'Charts/Tooltip',
  id: 'tooltip',
  ...chartControls,
} satisfies Meta<ChartArgs>
type Story = StoryObj<ChartArgs>
export const WithCustomizedStringContent: Story = {
  render: (args) => (
    <Frame
      {...args}
      title="Monthly targets"
      tooltip={
        <Tooltip<Sample>>{(row) => `${row.name} reached ${row.value} of ${row.goal}`}</Tooltip>
      }
    >
      <BarSeries dataKey="value" options={{ fill: args.color }} />
    </Frame>
  ),
}
export const Advanced: Story = {
  render: (args) => (
    <Frame
      {...args}
      title="Category breakdown"
      tooltip={
        <Tooltip<Sample> width={160} height={106}>
          {(row) => (
            <g fontSize={16}>
              <text x={12} y={20}>
                Category {row.name}
              </text>
              {(['value', 'trend', 'goal'] as const).map((key, i) => (
                <g transform={`translate(18,${42 + 24 * i})`} key={key}>
                  <Circle
                    diameter={10}
                    options={{ fill: i ? palette[i] : args.color, fillStyle: 'solid' }}
                  />
                  <text x={16} y={5}>
                    {key}
                  </text>
                  <text textAnchor="end" x={124} y={5}>
                    {row[key]}
                  </text>
                </g>
              ))}
            </g>
          )}
        </Tooltip>
      }
    >
      <BarSeries dataKey="value" options={{ fill: args.color }} />
      <BarSeries dataKey="trend" options={{ fill: palette[1] }} />
      <BarSeries dataKey="goal" options={{ fill: palette[2] }} />
    </Frame>
  ),
}
