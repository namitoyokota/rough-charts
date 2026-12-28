import '@fontsource/patrick-hand/latin-400.css'
import { hydrateRoot } from 'react-dom/client'
import { fixture, xScale, yScale, type Settings } from './fixture'

declare global {
  interface Window {
    initial: Settings
    markup: string
    update: (settings: Settings) => void
    unmount: () => void
    ranges: () => number[][]
  }
}
const container = document.querySelector('main')!
container.innerHTML = window.markup
const root = hydrateRoot(container, fixture(window.initial))
window.update = (settings) => root.render(fixture(settings))
window.unmount = () => root.unmount()
window.ranges = () => [xScale.range(), yScale.range()]
