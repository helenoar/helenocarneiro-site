'use client'

import Image from 'next/image'
import homeData from '@/data/home.json'
import { useLanguageStore } from '@/lib/language-store'
import LinhaCorpo from '@/components/marca/LinhaCorpo'

type Lang = 'pt' | 'en' | 'es' | 'fr'

const inicio = { pt: 'Início', en: 'Home', es: 'Inicio', fr: 'Accueil' }

// Abertura aprovada pelo Heleno (rodada 3, caminho C3 "pela base", 26/11/2026).
// O nome fica entre o fundo e a figura recortada: a figura entra pela base e toca so o pe
// das letras. Nenhuma letra pode sumir (diretriz 12). As posicoes vem da prancha 1440x900
// (notebook) e 390x844 (celular), em % do palco, para a relacao entre letras e corpo
// nao mudar com o tamanho da tela.
export default function HomePage() {
  const { lang } = useLanguageStore()
  const l = lang as Lang
  const funcoes = homeData.subtitles[l]
  const nome = homeData.name.split(' ')

  const figura = (
    <Image
      src="/tratadas/inicio-figura.webp"
      alt="Heleno Carneiro em Gerúndio"
      width={1600}
      height={1066}
      priority
      sizes="(max-width: 767px) 270vw, 80vw"
      className="h-auto w-full"
    />
  )

  return (
    <section className="relative h-svh min-h-[560px] w-full overflow-hidden bg-grafite">
      <Image src="/marca/mancha-topo.jpg" alt="" fill priority sizes="100vw" className="mancha-deriva object-cover opacity-90" />

      {/* Notebook e telas largas */}
      <div className="palco-inicio absolute bottom-0 left-1/2 hidden -translate-x-1/2 md:block">
        <h1
          className="titulo absolute whitespace-nowrap text-marca"
          style={{ left: '6.667%', top: '16.667%', fontSize: '14.583cqw', lineHeight: 1.3 }}
        >
          {nome[0]}
          <br />
          {nome.slice(1).join(' ')}
        </h1>
        <div className="zoom-lento absolute z-10" style={{ left: '13.889%', top: '46.667%', width: '79.167%' }}>
          {figura}
        </div>
        <LinhaCorpo
          entra
          tracos={[[{ x: 100.7, y: 33.33 }, { x: 91.53, y: 21.78 }]]}
          cabeca={{ x: 88.75, y: 18.44 }}
          rotulo={inicio[l]}
        />
        <p className="rotulo absolute z-30" style={{ left: '7.64%', bottom: '9.33%', fontSize: '16px' }}>
          {funcoes}
          <span className="ml-6 text-cinza-claro" style={{ fontSize: '13px' }}>
            foto @nu.olhar
          </span>
        </p>
      </div>

      {/* Celular */}
      <div className="palco-inicio-cel absolute bottom-0 left-0 w-full md:hidden">
        <p className="rotulo absolute z-30 pr-24" style={{ left: '5.13%', top: '21%', fontSize: '12px' }}>
          {funcoes}
        </p>
        <h1
          className="titulo absolute whitespace-nowrap text-marca"
          style={{ left: '5.13%', top: '28.3%', fontSize: '14.87cqw', lineHeight: 1.3 }}
        >
          {nome[0]}
          <br />
          {nome.slice(1).join(' ')}
        </h1>
        <div className="zoom-lento absolute z-10" style={{ left: '-94.9%', top: '25.6%', width: '261.8%' }}>
          {figura}
        </div>
        <LinhaCorpo
          entra
          tracos={[[{ x: 103, y: 18.2 }, { x: 93, y: 16.2 }]]}
          cabeca={{ x: 86, y: 15 }}
          rotulo={inicio[l]}
        />
        <p className="rotulo absolute bottom-4 right-5 z-30 text-cinza-claro" style={{ fontSize: '11px' }}>
          foto @nu.olhar
        </p>
      </div>
    </section>
  )
}
