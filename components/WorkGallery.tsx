'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect, useCallback } from 'react'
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
  work: Work
  indice: number
  total: number
  anterior: string
  proxima: string
  descricao: Record<Lang, string | null> | null
}

// Posicao da foto da abertura quando o corpo nao esta no centro (o texto fica no lado escuro).
const ENQUADRAMENTO: Record<string, string> = { gerundio: '78% 50%' }

const navTextos = {
  anterior: { pt: 'Anterior', en: 'Previous', es: 'Anterior', fr: 'Précédente' },
  proxima: { pt: 'Próxima', en: 'Next', es: 'Siguiente', fr: 'Suivante' },
  fechar: { pt: 'Fechar', en: 'Close', es: 'Cerrar', fr: 'Fermer' },
}

export default function WorkGallery({ work, indice, total, anterior, proxima, descricao }: Props) {
  const { lang } = useLanguageStore()
  const l = lang as Lang
  const [lightbox, setLightbox] = useState<number | null>(null)

  // A capa e uma copia da 01.jpg (CLAUDE.md): so entra na galeria se a obra nao tiver a 01,
  // para a mesma foto nao aparecer duas vezes.
  const photos = work.photos.includes('01.jpg') ? work.photos : ['cover.jpg', ...work.photos]
  const numero = `${String(indice + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
  const rotulo = navData.portfolio[l]
  const texto = descricao ? (descricao[l] ?? descricao.pt) : null
  // O titulo vertical sempre cabe inteiro na altura da tela, sem cortar letra.
  const tamanhoVertical = `min(112px, calc((100svh - 330px) / ${(work.title.length * 0.8).toFixed(2)}))`

  const close = useCallback(() => setLightbox(null), [])
  const next = useCallback(() => setLightbox((i) => (i === null ? i : (i + 1) % photos.length)), [photos.length])
  const prev = useCallback(
    () => setLightbox((i) => (i === null ? i : (i - 1 + photos.length) % photos.length)),
    [photos.length]
  )

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, close, next, prev])

  const informacoes = (
    <>
      <p className="rotulo text-marca">
        {rotulo} · {numero}
      </p>
      <p className="rotulo mt-4" style={{ fontSize: 16 }}>
        {work.credit}
      </p>
      {texto && <p className="corrido mt-6">{texto}</p>}
      <p className="rotulo mt-8 flex gap-6 text-cinza-claro">
        <Link href={`/portfolio/${anterior}`} className="hover:text-offwhite">
          ← {navTextos.anterior[l]}
        </Link>
        <Link href={`/portfolio/${proxima}`} className="hover:text-offwhite">
          {navTextos.proxima[l]} →
        </Link>
      </p>
    </>
  )

  return (
    <div className="pb-28">
      {/* ABERTURA notebook: foto exatamente na metade direita (o texto nunca cai sobre o corpo,
          qualquer que seja a obra), titulo vertical inteiro acima do menu */}
      <section className="relative hidden h-svh min-h-[640px] overflow-hidden md:block">
        <div className="absolute inset-y-0 left-1/2 right-0 overflow-hidden">
          <Image
            src={`/tratadas/${work.slug}/abertura.jpg`}
            alt={work.title}
            fill
            priority
            sizes="50vw"
            className="zoom-lento object-cover"
            style={{ objectPosition: ENQUADRAMENTO[work.slug] ?? '50% 50%' }}
          />
          {/* escurece o alto, onde ficam os idiomas (rotulo sempre legivel) */}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-grafite/75 to-transparent" />
        </div>
        <h1
          className="titulo absolute z-10 whitespace-nowrap text-marca"
          style={{
            left: 40,
            top: 'calc(100% - 130px)',
            fontSize: tamanhoVertical,
            lineHeight: 1,
            transform: 'rotate(-90deg)',
            transformOrigin: '0 0',
          }}
        >
          {work.title}
        </h1>
        <LinhaCorpo tracos={[[{ x: 16, y: -1 }, { x: 16, y: 67 }]]} cabeca={{ x: 16, y: 72.9 }} rotulo={rotulo} />
        <div className="absolute z-30" style={{ left: '20.1%', top: '27.8%', width: 'min(400px, 27%)' }}>
          {informacoes}
        </div>
      </section>

      {/* ABERTURA celular: foto na metade de cima, titulo na horizontal */}
      <section className="md:hidden">
        <div className="relative h-[55svh]">
          <Image
            src={`/tratadas/${work.slug}/abertura.jpg`}
            alt={work.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: ENQUADRAMENTO[work.slug] ?? '60% 50%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-grafite/80 via-transparent to-transparent" />
        </div>
        <div className="px-5 pt-8">
          <h1 className="titulo text-[32px] leading-[1.15] text-marca">{work.title}</h1>
          <div className="mt-6">{informacoes}</div>
        </div>
      </section>

      {/* GALERIA: mural sem espaco e sem buraco (diretriz 8), P&B e duotone alternados.
          Todas no mesmo formato; com numero impar de fotos, a ultima ocupa a largura toda.
          A ampliacao mostra a foto inteira. */}
      <section className="mt-16 md:mt-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {photos.map((photo, index) => {
            const sozinha = photos.length % 2 === 1 && index === photos.length - 1
            return (
              <button
                key={photo + index}
                onClick={() => setLightbox(index)}
                className={`relative block cursor-zoom-in overflow-hidden ${
                  sozinha ? 'aspect-[3/2] md:col-span-2 md:aspect-[2/1]' : 'aspect-[3/2]'
                }`}
                aria-label={`${work.title} ${index + 1} / ${photos.length}`}
              >
                <Image
                  src={`/tratadas/${work.slug}/${photo}`}
                  alt={`${work.title}, foto ${index + 1}`}
                  fill
                  className="object-cover object-[50%_30%]"
                  sizes={sozinha ? '100vw' : '(max-width: 767px) 100vw, 50vw'}
                />
              </button>
            )
          })}
        </div>
      </section>

      {/* Ampliacao */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-grafite"
            onClick={close}
          >
            <button onClick={close} className="rotulo absolute right-5 top-5 z-10 text-cinza-claro hover:text-offwhite md:right-[110px] md:top-10">
              {navTextos.fechar[l]}
            </button>
            <span className="rotulo absolute left-5 top-5 z-10 text-cinza-claro md:left-[110px] md:top-10">
              {lightbox + 1} / {photos.length}
            </span>
            {photos.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    prev()
                  }}
                  aria-label={navTextos.anterior[l]}
                  className="rotulo absolute bottom-6 left-5 z-10 text-cinza-claro hover:text-offwhite md:left-[110px]"
                >
                  ← {navTextos.anterior[l]}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    next()
                  }}
                  aria-label={navTextos.proxima[l]}
                  className="rotulo absolute bottom-6 right-5 z-10 text-cinza-claro hover:text-offwhite md:right-[110px]"
                >
                  {navTextos.proxima[l]} →
                </button>
              </>
            )}
            <motion.div
              key={lightbox}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="relative h-[78vh] w-[92vw]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={`/tratadas/${work.slug}/${photos[lightbox]}`}
                alt={`${work.title}, foto ${lightbox + 1}`}
                fill
                className="object-contain"
                sizes="92vw"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
