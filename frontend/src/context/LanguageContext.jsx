// context/LanguageContext.jsx
// Provides language state and translation helper to the entire app.

import React, { createContext, useContext, useState, useCallback } from 'react'
import translations from '../translations.json'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  // Read saved language from localStorage (default to 'en')
  const [lang, setLangState] = useState(
    () => {
      const saved = localStorage.getItem('kisanai_lang')
      console.log('Initial language from localStorage:', saved)
      return saved || null
    }
  )

  // Save language to state + localStorage
  const setLang = useCallback((newLang) => {
    console.log('Setting language to:', newLang)
    if (!newLang) {
      localStorage.removeItem('kisanai_lang')
      setLangState(null)
    } else {
      localStorage.setItem('kisanai_lang', newLang)
      setLangState(newLang)
    }
  }, [])

  /**
   * Translation helper — t('crop.title')
   * Supports dot-notation paths like 'nav.home', 'chatbot.welcome'
   */
  const t = useCallback((key) => {
    const currentLang = lang || 'en'
    console.log('Translating with lang:', currentLang, 'key:', key)
    const keys = key.split('.')
    let value = translations[currentLang]
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k]
      } else {
        return key // Fallback to key if not found
      }
    }
    return value || key
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, clearLanguage: () => setLang(null) }}>
      {children}
    </LanguageContext.Provider>
  )
}

// Custom hook for easy usage in any component
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
