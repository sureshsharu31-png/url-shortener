'use client';

import { useEffect, useState } from 'react';

// Dark/light theme shared by both pages and remembered in the browser.
export function useTheme() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // localStorage only exists in the browser, so read it after mounting.
    setIsDark(localStorage.getItem('theme') !== 'light');
  }, []);

  const toggleTheme = () => {
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
    setIsDark(!isDark);
  };

  return { isDark, toggleTheme };
}
