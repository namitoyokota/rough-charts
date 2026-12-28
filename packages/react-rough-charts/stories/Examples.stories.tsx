import type { Meta, StoryObj } from '@storybook/react-vite'
import { Visits } from './example/Visits'
import code from './example/Visits.tsx?raw'

const meta = { title: 'Charts/Getting started', component: Visits } satisfies Meta<typeof Visits>
export default meta
export const DailyVisits: StoryObj<typeof meta> = {
  parameters: { docs: { source: { code, language: 'tsx' } } },
}
