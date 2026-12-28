import type { Meta, StoryObj } from '@storybook/react-vite'
import { BarSeries, ChartProvider, XAxis, YAxis } from 'rough-charts'

const meta = {
  title: 'Charts/Bar',
  component: ChartProvider,
} satisfies Meta<typeof ChartProvider>

export default meta

export const Basic: StoryObj<typeof meta> = {
  args: {
    height: 320,
    data: [
      { name: 'A', value: 30 },
      { name: 'B', value: 90 },
      { name: 'C', value: 50 },
    ],
    children: (
      <>
        <XAxis dataKey="name" />
        <YAxis />
        <BarSeries dataKey="value" options={{ fill: '#559bcb' }} />
      </>
    ),
  },
}
