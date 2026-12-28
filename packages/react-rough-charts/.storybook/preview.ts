import type { Preview } from '@storybook/react-vite'
import '@fontsource/patrick-hand/latin-400.css'
import './preview.css'

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: {
      include: ['height', 'roughness', 'color', 'width', 'fill', 'fillStyle'],
      matchers: { color: /color$/i },
    },
    options: { storySort: { order: ['RoughCharts', 'Style', 'Charts', 'Axes', 'Drawing'] } },
  },
}
export default preview
