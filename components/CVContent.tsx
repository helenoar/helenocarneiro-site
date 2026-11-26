'use client'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useLanguageStore } from '@/lib/language-store'
import navData from '@/data/nav.json'
import LinhaCorpo from '@/components/marca/LinhaCorpo'

type Lang = 'pt' | 'en' | 'es' | 'fr'

interface CVData {
  lang: string
  sections: {
    cover: {
      name: string
      pronouns: string
      subtitle: string
      contact: {
        instagram: string
        instagramUrl: string
        email: string
        phone: string
      }
      personalInfo?: {
        nationality: string
        pronounsAge: string
      }
      awards?: string[]
    }
    about: {
      title: string
      bio: string
      stats: Array<{ value: string; label: string }>
    }
    choreography: {
      title: string
      works: Array<{ number?: string; title: string; year: string; role: string; description?: string }>
    }
    teaching: {
      title: string
      description?: string
      workshopsHeading?: string
      items: string[]
      juryHeading?: string
      jury?: string[]
    }
    performance: {
      title: string
      subheading?: string
      works: Array<{ title: string; credit?: string; director?: string }>
    }
    training: {
      title: string
      columns: Array<{ heading: string; items: string[] }>
    }
    workshops: {
      title: string
      groups: Array<{ heading: string; items: string[] }>
    }
    festivals: {
      title: string
      subheading?: string
      items: Array<{ name: string; location: string; year?: string }>
    }
    showreel: {
      title: string
      links: Array<{ label: string; url: string; sublabel?: string }>
    }
  }
}

interface Props {
  allCVs: Record<Lang, CVData>
}

// So opacidade ao trocar de idioma (sem deslizar).
const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
}

export default function CVContent({ allCVs }: Props) {
  const { lang } = useLanguageStore()
  const l = lang as Lang
  const cv = allCVs[l]
  const s = cv.sections
  const [primeiro, ...outrosParagrafos] = s.about.bio.split('\n\n')
  const [destaque, ...outrosNumeros] = s.about.stats
  const rotulo = navData.cv[l]

  const sobreMim = (
    <>
      <h1 className="titulo text-[34px] md:text-[44px]">{s.about.title}</h1>
      <p className="corrido mt-6">
        <span className="nome">{s.cover.name}</span> <span className="text-cinza-claro">· {s.cover.pronouns}</span>
      </p>
      <p className="corrido mt-3">{primeiro}</p>
      {s.cover.awards && s.cover.awards.length > 0 && (
        <ul className="mt-6">
          {s.cover.awards.map((a, i) => (
            <li key={i} className="fio corrido py-3">
              {a}
            </li>
          ))}
        </ul>
      )}
    </>
  )

  return (
    <AnimatePresence mode="wait">
      <motion.div key={lang} variants={fade} initial="hidden" animate="visible" exit="exit">
        {/* ABERTURA: numero gigante, linha vinda do topo ate a bolinha, coluna "sobre mim" */}
        <section className="relative overflow-hidden">
          <Image src="/marca/mancha-baixo.jpg" alt="" fill priority sizes="100vw" className="mancha-deriva object-cover" />

          <div className="relative hidden h-svh min-h-[720px] md:block">
            <p className="rotulo absolute z-30" style={{ left: 110, top: '39%', fontSize: 16 }}>
              {destaque.label}
            </p>
            <div
              className="titulo absolute z-10 whitespace-nowrap text-marca"
              style={{ left: 96, top: '43%', fontSize: 'min(44svh, 26vw)', lineHeight: 1 }}
            >
              {destaque.value}
            </div>
            <LinhaCorpo tracos={[[{ x: 52.8, y: -1 }, { x: 52.8, y: 13.3 }]]} cabeca={{ x: 52.8, y: 19.1 }} rotulo={rotulo} />
            <div className="absolute z-30 w-[450px]" style={{ left: '61.1%', top: '16.7%' }}>
              {sobreMim}
            </div>
          </div>

          <div className="relative px-5 pb-16 pt-32 md:hidden">
            <div className="relative h-[230px]">
              <LinhaCorpo tracos={[[{ x: 106, y: 44 }, { x: 92, y: 40 }]]} cabeca={{ x: 84, y: 38 }} rotulo={rotulo} />
              <p className="rotulo absolute left-0 top-6">{destaque.label}</p>
              <div className="titulo absolute left-0 top-12 text-marca" style={{ fontSize: 150, lineHeight: 1 }}>
                {destaque.value}
              </div>
            </div>
            <div className="relative z-30 mt-6">{sobreMim}</div>
          </div>
        </section>

        {/* BIO (continuacao) + RETRATO exatamente na metade */}
        <section className="grid md:min-h-svh md:grid-cols-2">
          <div className="px-5 py-16 md:px-[110px] md:py-28">
            <p className="rotulo whitespace-pre-line text-cinza-claro">{s.cover.subtitle}</p>
            {outrosParagrafos.map((p, i) => (
              <p key={i} className="corrido mt-8 max-w-[62ch]">
                {p}
              </p>
            ))}
            <div className="mt-12 grid grid-cols-3 gap-6">
              {outrosNumeros.map((n, i) => (
                <div key={i} className="fio pt-4">
                  <div className="titulo text-[40px] text-marca" style={{ letterSpacing: '0.1em' }}>
                    {n.value}
                  </div>
                  <div className="rotulo mt-2 text-cinza-claro" style={{ fontSize: 12 }}>
                    {n.label}
                  </div>
                </div>
              ))}
            </div>
            <ul className="mt-12">
              <li className="fio corrido py-3">
                <a href={s.cover.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-marca">
                  {s.cover.contact.instagram}
                </a>
              </li>
              <li className="fio corrido py-3">
                <a href={`mailto:${s.cover.contact.email}`} className="hover:text-marca">
                  {s.cover.contact.email}
                </a>
              </li>
              <li className="fio corrido border-b border-b-cinza-claro/30 py-3">{s.cover.contact.phone}</li>
            </ul>
          </div>
          <div className="relative min-h-[70svh] md:min-h-0">
            <Image src="/tratadas/retrato-pb.jpg" alt={s.cover.name} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover object-[50%_30%]" />
          </div>
        </section>

        {/* DEMAIS SECOES: grade fixa, titulo na coluna da esquerda, conteudo na da direita */}
        <div className="space-y-24 px-5 pb-40 pt-24 md:px-[110px]">
          <Secao titulo={s.choreography.title}>
            {s.choreography.works.map((w, i) => (
              <div key={i} className="fio grid gap-2 py-5 md:grid-cols-[48px_1fr_150px]">
                <span className="rotulo text-cinza-claro">{w.number ?? String(i + 1).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <h3 className="titulo text-[22px]">{w.title}</h3>
                  <p className="rotulo mt-2 text-marca">{w.role}</p>
                  {w.description && <p className="corrido mt-3 max-w-[62ch] text-cinza-claro">{w.description}</p>}
                </div>
                <span className="rotulo md:text-right">{w.year}</span>
              </div>
            ))}
            <Fim />
          </Secao>

          <Secao titulo={s.teaching.title}>
            {s.teaching.description && <p className="corrido mb-8 max-w-[62ch]">{s.teaching.description}</p>}
            {s.teaching.workshopsHeading && <Subtitulo>{s.teaching.workshopsHeading}</Subtitulo>}
            <Lista itens={s.teaching.items} />
            {s.teaching.jury && s.teaching.jury.length > 0 && (
              <div className="mt-10">
                {s.teaching.juryHeading && <Subtitulo>{s.teaching.juryHeading}</Subtitulo>}
                <Lista itens={s.teaching.jury} />
              </div>
            )}
          </Secao>

          <Secao titulo={s.performance.title}>
            {s.performance.subheading && <Subtitulo>{s.performance.subheading}</Subtitulo>}
            <div className="grid md:grid-cols-2 md:gap-x-12">
              {s.performance.works.map((w, i) => (
                <div key={i} className="fio corrido py-3">
                  <span className="nome">{w.title}</span>
                  {(w.credit || w.director) && <span className="block text-cinza-claro">{w.credit || w.director}</span>}
                </div>
              ))}
            </div>
          </Secao>

          <Secao titulo={s.training.title}>
            <div className="grid gap-12 md:grid-cols-2">
              {s.training.columns.map((c, i) => (
                <div key={i}>
                  <Subtitulo>{c.heading}</Subtitulo>
                  <Lista itens={c.items} />
                </div>
              ))}
            </div>
          </Secao>

          <Secao titulo={s.workshops.title}>
            <div className="grid gap-12 md:grid-cols-2">
              {s.workshops.groups.map((g, i) => (
                <div key={i}>
                  <Subtitulo>{g.heading}</Subtitulo>
                  <Lista itens={g.items} />
                </div>
              ))}
            </div>
          </Secao>

          <Secao titulo={s.festivals.title}>
            {s.festivals.subheading && <Subtitulo>{s.festivals.subheading}</Subtitulo>}
            <div className="grid md:grid-cols-2 md:gap-x-12">
              {s.festivals.items.map((f, i) => (
                <div key={i} className="fio corrido py-3">
                  <span className="nome">{f.name}</span>
                  <span className="block text-cinza-claro">{f.location}</span>
                </div>
              ))}
            </div>
          </Secao>

          <Secao titulo={s.showreel.title}>
            {s.showreel.links.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="fio group flex items-baseline justify-between gap-6 py-4"
              >
                <span>
                  <span className="titulo text-[20px] transition-colors group-hover:text-marca">{link.label}</span>
                  {link.sublabel && <span className="corrido mt-1 block text-cinza-claro">{link.sublabel}</span>}
                </span>
                <span className="rotulo text-marca">↗</span>
              </a>
            ))}
            <Fim />
          </Secao>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-8 md:grid-cols-[300px_1fr] md:gap-16">
      <h2 className="titulo text-[24px] leading-[1.2] md:text-[28px]">{titulo}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h3 className="rotulo mb-3 text-marca">{children}</h3>
}

function Lista({ itens }: { itens: string[] }) {
  return (
    <ul>
      {itens.map((item, i) => (
        <li key={i} className="fio corrido py-3">
          {item}
        </li>
      ))}
      <Fim />
    </ul>
  )
}

function Fim() {
  return <div className="fio" aria-hidden="true" />
}
