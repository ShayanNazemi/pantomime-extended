import i18n from "i18next"
import fa from "locales/fa.json"
import { initReactI18next } from "react-i18next"

// The English strings in the code are the source text; fa.json holds the
// Persian that players see.
i18n.use(initReactI18next).init({
  lng: "fa",
  fallbackLng: false,
  initImmediate: false,
  resources: { fa: { translation: fa } },
  interpolation: {
    escapeValue: false, // React already safe from XSS
  },
})

export default i18n
