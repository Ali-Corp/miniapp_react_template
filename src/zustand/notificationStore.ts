import { create } from 'zustand'

// ============================================================================
// Store
// ============================================================================

type NotificationStore = {
  // Loading state
  loading: boolean
  loadingMessage?: string

  // Loading actions
  showLoading: (message?: string) => void
  hideLoading: () => void

  // Clear all notifications
  clearAll: () => void
}

// ============================================================================
// Store Implementation
// ============================================================================

export const useNotificationStore = create<NotificationStore>()((set) => ({
  // Initial state
  loading: true,
  loadingMessage: 'Loading...',

  // Loading actions
  showLoading: (message) => {
    set({ loading: true, loadingMessage: message })
  },

  hideLoading: () => {
    set({ loading: false, loadingMessage: undefined })
  },

  // Clear all notifications
  clearAll: () => {
    set({
      loading: false,
      loadingMessage: undefined,
    })
  },
}))
