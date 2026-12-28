import type { ReactNode } from 'react'
import type { Meta } from '@storybook/react-vite'
import { ChartProvider, XAxis, YAxis, Tooltip } from 'rough-charts'

export const samples = [30, 90, 50, 70].map((value, i) => ({
  name: 'ABCD'[i],
  value,
  trend: [60, 40, 80, 45][i],
  goal: [50, 65, 70, 80][i],
}))
export type Sample = (typeof samples)[number]
export const palette = ['#267aa8', '#ce4f32', '#148270', '#855896']
export interface ChartArgs {
  height: number
  roughness: number
  color: string
}
export const chartControls = {
  args: { height: 300, roughness: 1, color: '#559bcb' },
  argTypes: {
    height: { control: { type: 'range', min: 200, max: 500, step: 10 } },
    roughness: { control: { type: 'range', min: 0, max: 4, step: 0.25 } },
    color: { control: 'color' },
  },
} satisfies Meta<ChartArgs>

export function Frame({
  height,
  roughness,
  title,
  children,
  axes = true,
  tooltip = <Tooltip />,
}: Omit<ChartArgs, 'color'> & {
  title: string
  children: ReactNode
  axes?: boolean
  tooltip?: ReactNode
}) {
  return (
    <ChartProvider
      data={samples}
      title={title}
      height={height}
      options={{ roughness, seed: 42, stroke: '#234866' }}
    >
      {axes && (
        <>
          <XAxis dataKey="name" />
          <YAxis />
        </>
      )}
      {children}
      {tooltip}
    </ChartProvider>
  )
}
