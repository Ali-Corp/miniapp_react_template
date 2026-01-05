import { useContext } from 'react'
import { DIContext, DIContextValue } from 'src/utils/contexts/DIContext'

export const useDI = (): DIContextValue => {
  const context = useContext(DIContext)
  if (!context) {
    throw new Error('useDI must be used within DIContext.Provider')
  }
  return context
}
