import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState({
    primaryColor: '#3B82F6',
    secondaryColor: '#8B5CF6',
    backgroundColor: '#F9FAFB',
    textColor: '#1F2937',
    layout: 'modern'
  });
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTheme();
  }, []);

  const fetchTheme = async () => {
    try {
      const response = await fetch('/api/theme');
      if (response.ok) {
        const data = await response.json();
        setTheme(data.theme);
      }
    } catch (error) {
      console.error('Failed to fetch theme:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyThemeStyles = () => {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', theme.primaryColor);
    root.style.setProperty('--secondary-color', theme.secondaryColor);
    root.style.setProperty('--background-color', theme.backgroundColor);
    root.style.setProperty('--text-color', theme.textColor);
    root.style.setProperty('--layout-style', theme.layout);
  };

  useEffect(() => {
    if (!loading) {
      applyThemeStyles();
    }
  }, [theme, loading]); // eslint-disable-line react-hooks/exhaustive-deps

  const refreshTheme = () => {
    fetchTheme();
  };

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      setTheme, 
      loading, 
      refreshTheme,
      applyThemeStyles
    }}>
      {children}
    </ThemeContext.Provider>
  );
};