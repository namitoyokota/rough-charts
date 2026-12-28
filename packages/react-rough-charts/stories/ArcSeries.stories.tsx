import type { Meta, StoryObj } from '@storybook/react-vite'
import { Arc, ArcSeries } from 'rough-charts'
import { Frame, chartControls, palette, type ChartArgs, type Sample } from './shared'

export default {
  title: 'Charts/ArcSeries',
  id: 'arcseries',
  ...chartControls,
} satisfies Meta<ChartArgs>
type Story = StoryObj<ChartArgs>
export const Basic: Story = {
  render: (args) => (
    <Frame {...args} axes={false} title="Value shares">
      <ArcSeries dataKey="value" options={{ fill: args.color }} />
    </Frame>
  ),
}
export const TwoLevel: Story = {
  render: (args) => (
    <Frame {...args} axes={false} title="Outer values and inner trends">
      <ArcSeries dataKey="value" innerRadiusPercent={0.72}>
        {(_, shape, i) => (
          <Arc {...shape} options={{ ...shape.options, fill: i ? palette[i] : args.color }} />
        )}
      </ArcSeries>
      <ArcSeries dataKey="trend" outerRadiusPercent={0.6}>
        {(_, shape, i) => (
          <Arc
            {...shape}
            options={{
              ...shape.options,
              fill: i ? palette[i] : args.color,
              fillStyle: 'cross-hatch',
            }}
          />
        )}
      </ArcSeries>
    </Frame>
  ),
}
export const WithCustomizedShape: Story = {
  render: (args) => (
    <Frame {...args} axes={false} title="Variable radius by goal">
      <ArcSeries<Sample> dataKey="value">
        {({ goal }, shape, i) => (
          <Arc
            {...shape}
            outerRadius={((shape.outerRadius ?? 0) * goal) / 80}
            options={{ ...shape.options, fill: i ? palette[i] : args.color }}
          />
        )}
      </ArcSeries>
    </Frame>
  ),
}
