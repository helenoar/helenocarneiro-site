'use client'
import { useLanguageStore } from '@/lib/language-store'

const langs = ['PT', 'EN', 'ES', 'FR'] as const
const langMap = { PT: 'pt', EN: 'en', ES: 'es', FR: 'fr' } as const
const ariaLabels = {
  PT: 'Mudar para Português',
  EN: 'Switch to English',
  ES: 'Cambiar a Español',
  FR: 'Passer au Français',
} as const

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguageStore()

  return (
    <div className="flex items-center gap-4">
      {langs.map((l) => {
        const code = langMap[l]
        const isActive = lang === code
        return (
          <button
            key={l}
            onClick={() => setLang(code)}
            aria-label={ariaLabels[l]}
            aria-pressed={isActive}
            className={`rotulo transition-colors duration-200 ${
              isActive ? 'text-offwhite underline decoration-marca decoration-2 underline-offset-[6px]' : 'text-cinza-claro hover:text-offwhite'
            }`}
          >
            {l}
          </button>
        )
      })}
    </div>
  )
}
