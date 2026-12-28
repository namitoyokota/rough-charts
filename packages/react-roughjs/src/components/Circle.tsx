import * as React from 'react'
import { BaseOptions } from '../baseTypes'
import { useDrawEffect } from '../useDrawEffect'

export interface CircleProps extends BaseOptions {
  x?: number
  y?: number
  diameter?: number
}
export const Circle: React.FC<CircleProps> = (props) => {
  return useDrawEffect(
    'circle',
    [props.x ?? 0, props.y ?? 0, props.diameter ?? 0, props.options],
    props,
  )
}

Circle.displayName = 'Circle'

export default Circle
