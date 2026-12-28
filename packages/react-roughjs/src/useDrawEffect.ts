/* eslint-disable no-case-declarations */
import * as React from 'react'
import type { RoughSVG } from './baseTypes'
import { useShallowEqual } from './useShallowEqual'
import { Context } from './components/Context'
import { BaseOptions, RoughOptions } from './baseTypes'
import { loopHandlers } from './utils'

export type DrawFunction =
  'line' | 'rectangle' | 'ellipse' | 'circle' | 'linearPath' | 'polygon' | 'arc' | 'curve' | 'path'

const createSvgNode = (
  tagName: 'rect' | 'path',
  attributes: Record<string, unknown>,
): SVGElement => {
  const common = {
    opacity: '0',
    fill: 'black',
    stroke: 'black',
  }
  const attrs = {
    ...common,
    ...attributes,
  }
  const nsString = 'http://www.w3.org/2000/svg'
  const node = document.createElementNS(nsString, tagName)
  Object.entries(attrs).forEach(([attrName, attrValue]) => {
    node.setAttribute(attrName, String(attrValue))
  })
  return node
}
export function useDrawEffect<T extends DrawFunction>(
  drawFnName: T,
  deps: Parameters<RoughSVG[T]>,
  props: BaseOptions = {},
) {
  const value = React.useContext(Context)
  const nodeRef = React.useRef<SVGGElement>(null)
  const fakeNodeRef = React.useRef<SVGElement>(null)

  if (!value) {
    throw Error('Wrap Component inside <RoughProvider>')
  }
  const draw = value.rough[drawFnName].bind(value.rough) as (
    ...args: Parameters<RoughSVG[T]>
  ) => SVGGElement
  const createHitTarget = () => {
    switch (drawFnName) {
      case 'rectangle':
        return createSvgNode('rect', {
          x: deps[0],
          y: deps[1],
          width: deps[2],
          height: deps[3],
        })
      case 'path':
        const pathOptions = (deps[1] || {}) as RoughOptions
        return createSvgNode('path', {
          d: deps[0],
          fill: pathOptions.fill ? 'black' : 'none',
        })
      default:
        const options = deps[deps.length - 1] || {}
        const newOptions: RoughOptions = {
          ...(options as any),
          fill: 'black',
          fillStyle: 'solid',
        }
        const args = deps.slice() as typeof deps
        args[args.length - 1] = newOptions
        const node = draw(...args)
        node.setAttribute('opacity', '0')
        return node
    }
  }
  const {
    transform,
    opacity,
    onClick,
    onMouseOut,
    onMouseOver,
    cursor,
    strokeDasharray,
    onMouseMove,
  } = props
  const handlers = {
    onClick,
    onMouseOut,
    onMouseOver,
    onMouseMove,
  }
  const setAttribute = (node: SVGElement, attrs: Record<string, string | number | undefined>) => {
    Object.keys(attrs).forEach((attrName) => {
      if (attrName === 'strokeDasharray' && attrs[attrName] !== undefined) {
        node.setAttribute('stroke-dasharray', String(attrs[attrName]))
        return
      }
      if (attrs[attrName] !== undefined) {
        node.setAttribute(attrName, String(attrs[attrName]))
      }
    })
  }

  // Style Effect
  React.useEffect(() => {
    if (nodeRef.current) {
      setAttribute(nodeRef.current, {
        transform,
        opacity,
        cursor,
        strokeDasharray,
      })
    }
    if (fakeNodeRef.current) {
      setAttribute(fakeNodeRef.current, {
        transform,
      })
    }
  }, [transform, opacity, cursor, strokeDasharray])
  useShallowEqual(() => {
    if (value.root) {
      const node = draw(...deps)
      nodeRef.current = node
      const fakeNode = createHitTarget()
      fakeNodeRef.current = fakeNode
      setAttribute(node, {
        transform,
        opacity,
        cursor,
        strokeDasharray,
      })
      // NOTE node will be last child of its parent. Will cause some shadowing issues
      value.root.appendChild(node)
      if (fakeNode) {
        loopHandlers(fakeNode, 'addEventListener', handlers)
        setAttribute(fakeNode, {
          transform,
          cursor,
        })
        value.root.appendChild(fakeNode)
      } else {
        loopHandlers(node, 'addEventListener', handlers)
      }
      return () => {
        nodeRef.current = null
        node.remove()
        if (fakeNode) {
          fakeNodeRef.current = null
          loopHandlers(fakeNode, 'removeEventListener', handlers)
          fakeNode.remove()
        } else {
          loopHandlers(node, 'removeEventListener', handlers)
        }
      }
    }
    return () => {}
  }, [value.root, ...deps])
  return value
}
