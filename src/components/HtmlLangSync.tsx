'use client'

import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

// Keeps <html lang> in sync with the language chosen in the i18n selector,
// so the attribute always matches the language actually rendered.
export function HtmlLangSync() {
  const { i18n } = useTranslation()

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage || i18n.language || 'en'
  }, [i18n.language, i18n.resolvedLanguage])

  return null
}
