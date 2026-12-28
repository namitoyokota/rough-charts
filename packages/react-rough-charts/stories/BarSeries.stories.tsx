import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BarSeries, Rectangle } from 'rough-charts'
import { Path } from 'react-roughjs'
import { Frame, chartControls, palette, type ChartArgs, type Sample } from './shared'

const meta = {
  title: 'Charts/BarSeries',
  id: 'barseries',
  ...chartControls,
} satisfies Meta<ChartArgs>
export default meta
type Story = StoryObj<ChartArgs>

export const Basic: Story = {
  render: (args) => (
    <Frame {...args} title="Values by category">
      <BarSeries dataKey="value" options={{ fill: args.color }} />
    </Frame>
  ),
}

export const Grouped: Story = {
  render: (args) => (
    <Frame {...args} title="Value, trend and goal by category">
      <BarSeries dataKey="value" options={{ fill: args.color }} />
      <BarSeries dataKey="trend" options={{ fill: palette[1] }} />
      <BarSeries dataKey="goal" options={{ fill: palette[2] }} />
    </Frame>
  ),
}

function InteractiveBars(args: ChartArgs) {
  const [active, setActive] = useState<string>()
  const [selected, setSelected] = useState<string>()
  return (
    <>
      <p>Tab to a bar, then press Enter or Space to select it. Escape closes the tooltip.</p>
      <Frame {...args} title="Choose a category">
        <BarSeries<Sample> dataKey="value">
          {({ name, value }, shape) => (
            <Rectangle
              {...shape}
              onFocus={() => setActive(name)}
              onBlur={() => setActive(undefined)}
              onMouseOver={() => setActive(name)}
              onMouseOut={() => setActive(undefined)}
              onClick={() => setSelected(`${name} · ${value}`)}
              cursor="pointer"
              options={{
                ...shape.options,
                fill: args.color,
                fillStyle: active === name ? 'solid' : 'hachure',
              }}
            />
          )}
        </BarSeries>
      </Frame>
      <output>{selected ? `Selected ${selected}` : 'No selection yet'}</output>
    </>
  )
}
export const WithEventHandler: Story = {
  name: 'Keyboard and pointer selection',
  render: (args) => <InteractiveBars {...args} />,
}

export const WithCustomizedShape: Story = {
  render: (args) => (
    <Frame {...args} title="Triangular bars">
      <BarSeries dataKey="value">
        {(_, { x = 0, y = 0, height = 0, width = 0, options }) => (
          <Path
            d={`M ${x} ${y} v ${height} h ${width} Z`}
            options={{ ...options, fill: args.color, fillStyle: 'cross-hatch' }}
          />
        )}
      </BarSeries>
    </Frame>
  ),
}
