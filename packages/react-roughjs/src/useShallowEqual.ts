import { useState } from 'react'
import shallowEqual from 'shallowequal'

// Keep the previous tuple when callers recreate equivalent drawing options.
// State keeps speculative renders from changing the committed dependencies.
export function useShallowEqual<T extends readonly unknown[]>(args: T): T {
  const [previous, setPrevious] = useState(args)
  if (args.length === previous.length && args.every((arg, i) => shallowEqual(arg, previous[i]))) {
    return previous
  }
  setPrevious(args)
  return args
}
