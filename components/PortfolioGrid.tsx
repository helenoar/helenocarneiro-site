'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useLanguageStore } from '@/lib/language-store'
import navData from '@/data/nav.json'
import LinhaCorpo from '@/components/marca/LinhaCorpo'

type Lang = 'pt' | 'en' | 'es' | 'fr'

interface Work {
  slug: string
  title: string
  credit: string
  creditEn: string
  photos: string[]
}

interface Props {
  works: Work[]
}

// Mural sem espaco entre as capas (diretriz 8). Capas em P&B; no foco, a versao duotone
// aparece por opacidade, sem zoom. A primeira capa ocupa duas colunas (md e lg) e a ultima
// ocupa duas no lg, para as 13 obras fecharem as linhas sem sobrar capa sozinha.
export default function PortfolioGrid({ works }: Props) {
  const { lang } = useLanguageStore()
  const titulo = navData.portfolio[lang as Lang]

  return (
    <div className="pb-28">
      <header className="relative h-[260px] md:h-[330px]">
        <h1 className="titulo absolute bottom-10 left-5 text-[34px] md:left-[110px] md:text-[44px]">{titulo}</h1>
        <LinhaCorpo
          tracos={[[{ x: 104, y: 70 }, { x: 93, y: 62 }]]}
          cabeca={{ x: 88.5, y: 58 }}
          rotulo={titulo}
          className="hidden md:block"
        />
      </header>

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {works.map((work, i) => {
          const primeira = i === 0
          const ultima = i === works.length - 1
          const forma = primeira
            ? 'aspect-[4/3] md:col-span-2 md:aspect-[8/3]'
            : ultima
              ? 'aspect-[4/3] lg:col-span-2 lg:aspect-[8/3]'
              : 'aspect-[4/3]'
          return (
            <li key={work.slug} className={`relative ${forma}`}>
              <Link href={`/portfolio/${work.slug}`} className="group absolute inset-0 block overflow-hidden">
                <Image
                  src={`/tratadas/${work.slug}/capa-pb.jpg`}
                  alt={work.title}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover"
                />
                <Image
                  src={`/tratadas/${work.slug}/capa-duo.jpg`}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-grafite/90 via-grafite/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <p className="rotulo text-marca" style={{ fontSize: 12 }}>
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h2 className="titulo mt-2 text-[20px] leading-[1.15]">{work.title}</h2>
                  <p className="corrido mt-1 text-cinza-claro" style={{ fontSize: 16 }}>
                    {work.credit}
                  </p>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
