import * as React from 'react'
import { BaseOptions, Point } from '../baseTypes'
import { useDrawEffect } from '../useDrawEffect'

const defaultPoints: Point[] = [[0, 0]]
export interface CurveProps extends BaseOptions {
  points?: Point[]
}

export const Curve: React.FC<CurveProps> = (props) => {
  return useDrawEffect('curve', [props.points ?? defaultPoints, props.options], props)
}

Curve.displayName = 'Curve'

export default Curve
