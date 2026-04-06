import { createContext, useContext, useState } from 'react'
import translations from '../i18n'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  function t(key) {
    return translations[language]?.[key] ?? translations['en'][key] ?? key
  }

  function toggle() {
    setLanguage(l => (l === 'en' ? 'it' : 'en'))
  }

  return (
    <LanguageContext.Provider value={{ language, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
