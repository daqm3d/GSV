import { defineBoot } from '#q-app'
import { createI18n } from 'vue-i18n'
import messages from '@/i18n'

const LOCALE_STORAGE_KEY = 'gsv.locale'
const SUPPORTED_LOCALES = ['es', 'en']

function normalizeLocale(locale) {
  if (!locale) return null
  if (locale === 'en-US') return 'en'
  return SUPPORTED_LOCALES.includes(locale) ? locale : null
}

function resolveInitialLocale() {
  const savedLocale = normalizeLocale(localStorage.getItem(LOCALE_STORAGE_KEY))

  if (savedLocale) {
    return savedLocale
  }

  const browserLocale = navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
  return browserLocale
}

export default defineBoot(({ app }) => {
  const locale = resolveInitialLocale()

  const i18n = createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'en',
    globalInjection: true,
    messages
  })

  app.use(i18n)
})

export { LOCALE_STORAGE_KEY, SUPPORTED_LOCALES }
