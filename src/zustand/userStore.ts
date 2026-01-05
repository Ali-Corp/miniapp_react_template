import { create } from 'zustand'
import { User } from 'src/types/user'

export type UserStore = {
  // State
  mauid?: string
  phoneNumber?: string
  user?: User | null

  // Actions
  reset: () => void
  setUser: (userData: {
    mauid?: string
    phoneNumber?: string
    user?: User | null
  }) => void
}

export const useUserStore = create<UserStore>()((set) => ({
  // Initial state
  mauid: undefined,
  phoneNumber: undefined,
  user: null,

  // Actions
  reset: () => {
    set({
      mauid: undefined,
      phoneNumber: undefined,
      user: null,
    })
  },

  setUser: (userData) => {
    set({
      mauid: userData.mauid,
      phoneNumber: userData.phoneNumber,
      user: userData.user,
    })
  },
}))
