export type Lang = 'en' | 'fa'
export type Localized<T> = Record<Lang, T>

const STORAGE_KEY = 'mj.lang'
const titles: Localized<string> = {
  en: 'Morteza Javaheri — .NET Software Engineer & Backend Developer',
  fa: 'مرتضی جواهری — مهندس نرم‌افزار ‎.NET و برنامه‌نویس بک‌اند',
}

function initial(): Lang {
  try {
    const param = new URLSearchParams(location.search).get('lang')
    const value = param ?? localStorage.getItem(STORAGE_KEY)
    return value === 'fa' ? 'fa' : 'en'
  } catch {
    return 'en'
  }
}

function apply(lang: Lang) {
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr'
  document.title = titles[lang]
}

const current = initial()
apply(current)

/**
 * Switching reloads the page: every section, measurement and 3D label starts clean
 * in the new language and direction, and the reload keeps the scroll position.
 */
export function setLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* storage unavailable — the URL still carries the choice */
  }
  const url = new URL(location.href)
  url.searchParams.set('lang', lang)
  history.replaceState(null, '', url)
  location.reload()
}

/** Fixed for the lifetime of the page. */
export const useLang = () => current
