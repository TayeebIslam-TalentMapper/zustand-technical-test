import { create } from 'zustand'

// Example: global UI state (e.g., sidebar, theme, etc.)
const useUIStore = create(set => ({
  sidebarCollapsed: false,
  toggleSidebar: () => set(state => ({ sidebarCollapsed: !state.sidebarCollapsed })),
}))

export default useUIStore
