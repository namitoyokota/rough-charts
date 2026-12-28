import * as React from 'react'
import { BaseOptions } from '../baseTypes'
import { useDrawEffect } from '../useDrawEffect'

export interface PathProps extends BaseOptions {
  d?: string
}

export const Path: React.FC<PathProps> = (props) => {
  return useDrawEffect('path', [props.d ?? '', props.options], props)
}

Path.displayName = 'Path'

export default Path
