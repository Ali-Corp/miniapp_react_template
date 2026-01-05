import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en'
import vi from './vi'

export const initI18n = (language: 'vi' | 'en' = 'vi') => {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      vi: { translation: vi },
    },
    lng: language,
    fallbackLng: 'vi',
    interpolation: {
      escapeValue: false,
    },
  })
}

export default i18n
