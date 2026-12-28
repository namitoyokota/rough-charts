import * as React from 'react'
import { BaseOptions } from '../baseTypes'
import { useDrawEffect } from '../useDrawEffect'

export interface ArcProps extends BaseOptions {
  x?: number
  y?: number
  width?: number
  height?: number
  start?: number
  stop?: number
  closed?: boolean
}

export const Arc: React.FC<ArcProps> = (props) => {
  useDrawEffect(
    'arc',
    [
      props.x ?? 0,
      props.y ?? 0,
      props.width ?? 0,
      props.height ?? 0,
      props.start ?? 0,
      props.stop ?? Math.PI / 2,
      props.closed ?? false,
      props.options,
    ],
    props,
  )
  return null
}

Arc.displayName = 'Arc'

export default Arc
