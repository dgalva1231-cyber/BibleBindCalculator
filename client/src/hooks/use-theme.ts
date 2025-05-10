import { useEffect, useState } from "react";

type Theme = "dark" | "light" | "system";

// Helper to check if we're in the browser environment
const isClient = typeof window !== "undefined";

// Helper to handle storing/retrieving the theme preference in localStorage
function getThemePreference(): Theme {
  if (!isClient) return "system";
  
  // Try to get from localStorage, fallback to system preference
  const storedTheme = window.localStorage.getItem("theme") as Theme | null;
  
  if (storedTheme) {
    return storedTheme;
  }
  
  // Check for system preference
  const systemPreference = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
    
  return systemPreference;
}

// Apply theme to document
function applyTheme(theme: Theme) {
  if (!isClient) return;
  
  const root = window.document.documentElement;
  const isDark = theme === "dark" || 
                (theme === "system" && 
                 window.matchMedia("(prefers-color-scheme: dark)").matches);
  
  // Remove previous class and add new one
  root.classList.remove("light", "dark");
  
  if (isDark) {
    root.classList.add("dark");
  } else {
    root.classList.add("light");
  }
}

// Hook to manage theme
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => getThemePreference());
  
  // Function to set theme and store in localStorage
  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    
    if (isClient) {
      window.localStorage.setItem("theme", newTheme);
    }
  };
  
  // Apply theme whenever it changes
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);
  
  // Listen for system preference changes if theme is set to "system"
  useEffect(() => {
    if (!isClient || theme !== "system") return;
    
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    
    // Initial application
    applyTheme("system");
    
    // Update when the system preference changes
    const listener = () => {
      applyTheme("system");
    };
    
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, [theme]);
  
  return { theme, setTheme };
}