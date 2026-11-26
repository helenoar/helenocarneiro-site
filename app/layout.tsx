import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import PageTransition from '@/components/PageTransition'

// Archivo com o eixo de largura: titulos e rotulos usam 62% (font-stretch), texto corrido 100%.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo-var',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Heleno Carneiro',
  description: 'Bailarino · Ator · Pesquisador do movimento · Coreógrafo',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt">
      <body className={`${archivo.variable} bg-grafite text-offwhite`}>
        <Header />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
      </body>
    </html>
  )
}
