import * as React from 'react'
import type { RoughSVG } from '../baseTypes'

export interface ContextProps {
  rough: RoughSVG,
  root: SVGGElement | null
}


export const Context = React.createContext<ContextProps | null>(null)
