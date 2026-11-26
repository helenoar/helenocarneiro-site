import { notFound } from 'next/navigation'
import portfolioData from '@/data/portfolio.json'
import cvPt from '@/data/cv-pt.json'
import cvEn from '@/data/cv-en.json'
import cvEs from '@/data/cv-es.json'
import cvFr from '@/data/cv-fr.json'
import WorkGallery from '@/components/WorkGallery'

interface Props {
  params: Promise<{ slug: string }>
}

const cvs = { pt: cvPt, en: cvEn, es: cvEs, fr: cvFr }

// A descricao da obra vem do curriculo (coreografia), quando a obra aparece la.
// Obras sem descricao no curriculo mostram so titulo e credito.
function descricoes(titulo: string) {
  const achar = (cv: typeof cvPt) =>
    cv.sections.choreography.works.find((w) => w.title.toLowerCase() === titulo.toLowerCase())?.description ?? null
  const pt = achar(cvPt)
  if (!pt) return null
  return { pt, en: achar(cvs.en), es: achar(cvs.es), fr: achar(cvs.fr) }
}

export async function generateStaticParams() {
  return portfolioData.map((work) => ({ slug: work.slug }))
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params
  const indice = portfolioData.findIndex((w) => w.slug === slug)
  if (indice < 0) notFound()
  const work = portfolioData[indice]
  const total = portfolioData.length
  const anterior = portfolioData[(indice - 1 + total) % total].slug
  const proxima = portfolioData[(indice + 1) % total].slug

  return (
    <WorkGallery
      work={work}
      indice={indice}
      total={total}
      anterior={anterior}
      proxima={proxima}
      descricao={descricoes(work.title)}
    />
  )
}
