import React from 'react'

const ThemedContext = React.createContext({
  isDark: false,
  changeTheme: () => {},
  savedList: [],
  addToSaved: () => {},
})

export default ThemedContext
