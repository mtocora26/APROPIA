import { createContext, useContext } from 'react'

export const AuthContext = createContext({ user: null })

/** `{ user }`: the signed-in tutor ({ usuario, rol }) or null. */
export function useAuth() {
  return useContext(AuthContext)
}
