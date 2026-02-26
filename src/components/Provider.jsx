import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

import { ThemeContext } from '../context/ThemeContext'; // Adjust the import path as necessary

export const ThemeProvider = ({children}) => {
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('dark-mode')
    return savedMode === 'true' || false
  })

  useEffect(() => {
    localStorage.setItem('dark-mode', darkMode)
    document.body.className = darkMode ? 'dark-mode' : ''
  }, [darkMode])


  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode);
  }
  
  ThemeProvider.propTypes = {
    children: PropTypes.node.isRequired,
  };

  return (
    <ThemeContext.Provider value={{darkMode, toggleDarkMode}}>
      {children}
    </ThemeContext.Provider>
  )
}
