import * as React from 'react'
import { BaseOptions, Point } from '../baseTypes'
import { useDrawEffect } from '../useDrawEffect'

export interface PolygonProps extends BaseOptions {
  vertices?: Point[]
}

export const Polygon: React.FC<PolygonProps> = (props) => {
  return useDrawEffect('polygon', [props.vertices ?? [], props.options], props)
}

Polygon.displayName = 'Polygon'

export default Polygon
