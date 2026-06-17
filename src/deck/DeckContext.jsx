import { createContext, useContext } from 'react'

export const DeckContext = createContext(null)

export function useDeckState() {
  const ctx = useContext(DeckContext)
  if (!ctx) throw new Error('useDeckState must be used inside DeckProvider')
  return ctx
}
