'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import { useLanguageStore } from '@/lib/language-store'
import navData from '@/data/nav.json'

type Lang = 'pt' | 'en' | 'es' | 'fr'

// Informacao nos cantos (diretriz 13): HAr no alto a esquerda, idiomas no alto a direita,
// menu em rotulos embaixo a esquerda. No celular fica tudo no alto, para nada cair
// por cima do corpo na abertura (texto nunca sobre o corpo, diretriz 8).
export default function Header() {
  const pathname = usePathname()
  const { lang } = useLanguageStore()
  const l = lang as Lang

  const items = [
    { label: navData.cv[l], href: '/cv' },
    { label: navData.portfolio[l], href: '/portfolio' },
    { label: navData.videos[l], href: '/videos' },
  ]

  // Na pagina de videos o menu de baixo fica sobre o bloco limao: texto em grafite, sem faixa escura.
  const sobreBloco = pathname.startsWith('/videos')

  const menu = (grafite: boolean) => (
    <ul className="flex gap-5 md:gap-8">
      {items.map((item) => {
        const ativo = pathname.startsWith(item.href)
        const cor = grafite
          ? ativo
            ? 'text-grafite underline decoration-2 underline-offset-[6px]'
            : 'text-grafite/70 hover:text-grafite'
          : ativo
            ? 'text-marca'
            : 'text-cinza-claro hover:text-offwhite'
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={ativo ? 'page' : undefined}
              className={`rotulo transition-colors duration-200 ${cor}`}
            >
              {item.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between bg-gradient-to-b from-grafite/90 to-transparent px-5 pb-8 pt-5 md:bg-none md:px-[110px] md:pb-0 md:pt-10">
        <Link href="/" aria-label="Início" className="pointer-events-auto">
          <Image src="/marca/har-escuro.svg" alt="HAr" width={70} height={70} priority className="h-auto w-12 md:w-[70px]" />
        </Link>
        <div className="pointer-events-auto flex flex-col items-end gap-3">
          <LanguageSwitcher />
          <nav aria-label="Menu" className="md:hidden">
            {menu(false)}
          </nav>
        </div>
      </header>

      <nav
        aria-label="Menu"
        className={`pointer-events-none fixed inset-x-0 bottom-0 z-50 hidden px-[110px] pb-8 pt-16 md:block ${
          sobreBloco ? '' : 'bg-gradient-to-t from-grafite via-grafite/70 to-transparent'
        }`}
      >
        <div className="pointer-events-auto inline-block">{menu(sobreBloco)}</div>
      </nav>
    </>
  )
}
