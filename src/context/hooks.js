import { createContext, useContext } from 'react'

export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
})

export const ToastContext = createContext({
  showToast: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}

export function useToast() {
  return useContext(ToastContext)
}
