import { createContext, useContext } from "react";

/*
  Creating Theme Context

  createContext() creates a global storage where we can store
  states, variables, and functions which can be accessed by any component.

  The object passed inside createContext() is the default value.
  It helps with:
  - Auto suggestions
  - Avoiding undefined errors
  - Showing what values this context will provide
*/

export const ThemeContext = createContext({
  // State value to store the current theme mode
  // Initial/default theme is light
  themeMode: "light",

  // Function placeholder for enabling dark mode & light mode
  // Actual logic will be provided inside ThemeProvider value
  darkTheme: () => {},
  lightTheme: () => {},
});

/*
  Creating Theme Provider

  Provider is responsible for wrapping components
  and giving them access to context data.

  Instead of creating a separate ThemeProvider component file,
  we directly export ThemeContext.Provider.
*/

export const ThemeProvider = ThemeContext.Provider;

/*
  Custom Hook - useTheme()

  This is a helper hook to access ThemeContext easily.

  Without custom hook:
  const data = useContext(ThemeContext)

  With custom hook:
  const data = useTheme()

  It keeps code cleaner and reusable.
*/

export default function useTheme() {
  return useContext(ThemeContext);
}
