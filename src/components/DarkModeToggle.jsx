import React from 'react'

const DarkModeToggle = ({ darkMode, toggleDarkMode }) => {
  // TODO: Implement dark mode toggle logic

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={toggleDarkMode}
    >
      {darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      </button>
  )
}

export default DarkModeToggle
