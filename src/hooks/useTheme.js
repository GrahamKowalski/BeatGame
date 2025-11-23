/**
 * useTheme Hook
 * Manages theme state and applies global styles
 */

import { useState, useEffect } from 'react';
import { getTheme, applyGlobalStyles } from '../styles';

export function useTheme(initialTheme = 'dark') {
  // Load theme from localStorage or use initial
  const [themeName, setThemeName] = useState(() => {
    const saved = localStorage.getItem('synthjam-theme');
    return saved || initialTheme;
  });
  
  // Get theme object
  const theme = getTheme(themeName);
  
  // Apply global styles when theme changes
  useEffect(() => {
    applyGlobalStyles(theme);
    localStorage.setItem('synthjam-theme', themeName);
  }, [theme, themeName]);
  
  // Helper to cycle through themes
  const cycleTheme = () => {
    const themes = ['dark', 'light', 'neon', 'cyberpunk'];
    const currentIndex = themes.indexOf(themeName);
    const nextIndex = (currentIndex + 1) % themes.length;
    setThemeName(themes[nextIndex]);
  };
  
  return {
    theme,
    themeName,
    setThemeName,
    cycleTheme
  };
}

export default useTheme;
