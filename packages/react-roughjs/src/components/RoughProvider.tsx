import * as React from 'react'
import rough from 'roughjs'
import { Context, type ContextProps } from './Context'
import type { RoughConfig, RoughOptions } from '../baseTypes'

export interface Config extends RoughConfig {
  options?: RoughOptions
}
export interface RoughProviderProps extends React.SVGAttributes<SVGGElement> {
  config?: Config
}

export const RoughProvider = ({ config, children, ...rest }: RoughProviderProps) => {
  const ref = React.useRef<SVGGElement>(null)
  const [value, setValue] = React.useState<ContextProps | null>(null)
  React.useEffect(() => {
    const root = ref.current
    if (root?.ownerSVGElement) {
      setValue({ root, rough: rough.svg(root.ownerSVGElement, config) })
    }
  }, [config])
  return (
    <g {...rest} ref={ref}>
      {value && <Context.Provider value={value}>{children}</Context.Provider>}
    </g>
  )
}

RoughProvider.displayName = 'RoughProvider'
export default RoughProvider
