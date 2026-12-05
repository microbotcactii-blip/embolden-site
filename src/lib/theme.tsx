import { createContext, useCallback, useContext, useEffect, useState } from "react"

export type Theme = "light" | "dark"

const STORAGE_KEY = "embolden-theme"
const THEME_COLOR = { light: "#082319", dark: "#0c1d1a" }

function readInitial(): Theme {
  // index.html already applied the class before paint; mirror it.
  if (typeof document !== "undefined" && document.documentElement.classList.contains("dark")) return "dark"
  return "light"
}

const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({ theme: "light", toggle: () => {} })

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readInitial)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", theme === "dark")
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme])
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark"
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* storage unavailable: the choice just won't persist */
      }
      return next
    })
  }, [])

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
