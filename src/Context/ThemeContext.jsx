import React, { useState ,createContext } from 'react'
export const ThemeStateContext = createContext()
export const ThemeMethodContext = createContext()
const ThemeContext = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false)
  const toggleTheme = () => {
    setDarkMode(!darkMode)
  }
  return (
    <ThemeMethodContext.Provider value={{ toggleTheme }}>
      <ThemeStateContext.Provider value={{ darkMode }}>
        {children}
      </ThemeStateContext.Provider>
    </ThemeMethodContext.Provider>
  )
}

export default ThemeContext
