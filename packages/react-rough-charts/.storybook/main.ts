import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  addons: ['@storybook/addon-docs'],
  stories: ['../stories/*.mdx', '../stories/*.stories.tsx'],
  viteFinal(config) {
    // Keep static assets relative for GitHub Pages project sites.
    return { ...config, base: './' }
  },
}
export default config
