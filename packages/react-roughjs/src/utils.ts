import { Handlers } from './baseTypes'

export const loopHandlers = (
  node: SVGElement | HTMLElement,
  fName: 'addEventListener' | 'removeEventListener',
  handlers: Handlers,
) => {
  Object.entries(handlers).forEach(([name, handler]) => {
    const eventName = name.replace('on', '').toLowerCase()
    if (handler) node[fName](eventName, handler as EventListener)
  })
}
