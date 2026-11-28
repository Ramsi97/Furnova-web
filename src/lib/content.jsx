import { createContext, useContext, useEffect, useState } from 'react'
import { api } from './api'

const ContentContext = createContext(null)

export function ContentProvider({ children }) {
  const [state, setState] = useState({ content: null, error: null })

  useEffect(() => {
    api('/content')
      .then((content) => setState({ content, error: null }))
      .catch((error) => setState({ content: null, error }))
  }, [])

  return <ContentContext.Provider value={state}>{children}</ContentContext.Provider>
}

export const useContent = () => useContext(ContentContext)
