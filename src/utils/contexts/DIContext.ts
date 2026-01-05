import { createContext } from 'react'
import { Env } from 'src/types'

export interface DIContextValue {
  env: Env
}

export const DIContext = createContext<DIContextValue | null>(null)
