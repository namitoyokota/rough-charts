import * as React from 'react'
import { BaseOptions, Point } from '../baseTypes'
import { useDrawEffect } from '../useDrawEffect'

export interface LinearPathProps extends BaseOptions {
  points?: Point[]
}

export const LinearPath: React.FC<LinearPathProps> = (props) => {
  return useDrawEffect('linearPath', [props.points ?? [], props.options], props)
}

LinearPath.displayName = 'LinearPath'

export default LinearPath
