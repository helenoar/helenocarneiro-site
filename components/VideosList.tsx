'use client'
import { useState } from 'react'
import Image from 'next/image'
import { useLanguageStore } from '@/lib/language-store'
import navData from '@/data/nav.json'
import LinhaCorpo from '@/components/marca/LinhaCorpo'

type Lang = 'pt' | 'en' | 'es' | 'fr'

interface Video {
  id: string
  label: string
  youtubeId?: string
  videoSrc?: string
  description: string
}

interface Props {
  videos: Video[]
}

// Video em cima (60%) e bloco limao embaixo (40%), como nos stories (diretriz 9.3):
// o texto mora junto do video, no bloco de cor, nunca numa pagina separada.
export default function VideosList({ videos }: Props) {
  const { lang } = useLanguageStore()
  const rotulo = navData.videos[lang as Lang]
  const [atual, setAtual] = useState(0)
  const v = videos[atual]

  const player = v.videoSrc ? (
    <video
      key={v.id}
      src={v.videoSrc}
      poster={`/tratadas/videos/${v.id}.jpg`}
      controls
      playsInline
      className="absolute inset-0 h-full w-full bg-grafite"
    />
  ) : (
    <iframe
      key={v.id}
      src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?rel=0`}
      title={v.label}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      className="absolute inset-0 h-full w-full border-0"
    />
  )

  const lista = (
    <ul>
      {videos.map((item, i) => (
        <li key={item.id} className="border-t border-grafite/40">
          <button
            onClick={() => setAtual(i)}
            aria-pressed={i === atual}
            className="corrido flex w-full gap-4 py-3 text-left text-grafite"
          >
            <span className="rotulo pt-[2px]">{String(i + 1).padStart(2, '0')}</span>
            <span className={i === atual ? 'nome underline decoration-2 underline-offset-4' : 'hover:underline'}>{item.label}</span>
          </button>
        </li>
      ))}
      <li className="border-t border-grafite/40" aria-hidden="true" />
    </ul>
  )

  return (
    <div>
      {/* Notebook */}
      <section className="hidden h-svh min-h-[720px] grid-rows-[60%_40%] md:grid">
        <div className="relative overflow-hidden">
          <Image src="/marca/mancha-dir.jpg" alt="" fill sizes="100vw" className="mancha-deriva object-cover opacity-80" />
          <div className="absolute bottom-0 left-[110px] top-[120px] aspect-video">{player}</div>
          <LinhaCorpo tracos={[[{ x: 101, y: 30 }, { x: 92, y: 34 }]]} cabeca={{ x: 87.5, y: 36 }} rotulo={rotulo} />
        </div>
        <div className="relative grid grid-cols-[1fr_330px] gap-16 bg-marca px-[110px] pt-10 text-grafite">
          <div className="min-w-0">
            <h1 className="titulo text-grafite" style={{ fontSize: 'clamp(30px, 3.4vw, 50px)', lineHeight: 1.15, textWrap: 'balance' }}>
              {v.label}
            </h1>
            <p className="corrido mt-5">{v.description}</p>
          </div>
          <div>{lista}</div>
        </div>
      </section>

      {/* Celular */}
      <section className="pt-32 md:hidden">
        <div className="relative aspect-video w-full">{player}</div>
        <div className="bg-marca px-5 pb-16 pt-8 text-grafite">
          <h1 className="titulo text-[26px] leading-[1.2] text-grafite">{v.label}</h1>
          <p className="corrido mt-4">{v.description}</p>
          <div className="mt-8">{lista}</div>
        </div>
      </section>
    </div>
  )
}
