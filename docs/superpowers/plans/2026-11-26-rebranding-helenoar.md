# Rebranding HelenoAr · site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Aplicar a identidade HelenoAr (diretriz v4.9) às quatro telas do site, sem mudar conteúdo nem estrutura.

**Architecture:** Fotos tratadas viram arquivos estáticos gerados por um script Python com as rampas exatas da diretriz (o navegador não reproduz as rampas). A marca entra por tokens no `globals.css` (Tailwind v4 `@theme`), três classes tipográficas (`titulo`, `rotulo`, `corrido`) e um componente `LinhaCorpo` (traços em SVG com `vector-effect: non-scaling-stroke` e bolinha e rótulo em HTML, posicionados em % da caixa). A abertura do início é um "palco" de proporção fixa com `container-type: inline-size`, para a relação entre nome e figura não mudar com o tamanho da tela.

**Tech Stack:** Next.js 16.2 (App Router), React 19, Tailwind v4, Framer Motion 12, `next/font/google` (Archivo com eixo `wdth`), Python 3 + numpy + Pillow (script de fotos), Swift + Vision do macOS (máscara da figura, já gerada).

**Spec:** `docs/superpowers/specs/2026-11-26-rebranding-helenoar-design.md`

## Global Constraints
- Cor da família no site: só #BFC566. Base: #1C1C1C, #F2F0EC, #ECEAE4, #CFCDC7, #4A4946. Nenhum #FF006E, nenhuma Barlow.
- Título: Archivo `font-stretch: 62%`, 800, caixa-alta, `letter-spacing: .3em`. Rótulo: 62%, 800, `.14em`. Corrido: Archivo 100%, 400, ≥ 16 px, entrelinha 1,3, à esquerda, nomes em 600.
- Rampas copiadas da diretriz §5.3, duotone sempre a 50%. Grão desvio 9.
- Linha sempre termina na bolinha; rótulo centralizado 32 px abaixo do centro da bolinha; linha nunca corta texto nem logo.
- Nome no início: nenhuma letra escondida; a figura cobre só o pé das letras.
- Transições só por opacidade. `prefers-reduced-motion` desliga deriva, zoom e desenho da linha.
- Não mexer em `main`. Commits no ramo `rebranding-helenoar`.
- Sem testes automatizados no repositório: a verificação de cada tarefa é `npm run build`, `npm run lint` e capturas de tela (Chrome headless) nos tamanhos 1440×900 e 390×844, conferidas contra a checklist da diretriz §1.

---

### Task 1: Fotos tratadas, grão, manchas e logos

**Files:**
- Create: `scripts/tratar-fotos.py` (cópia de `../rebranding-sites/tools/tratar-fotos.py` + função `main` do site)
- Create: `scripts/recorte.swift`, `scripts/mascaras/gerundio-09.png` (máscara Vision já gerada)
- Create (gerados): `public/tratadas/<slug>/capa-pb.jpg`, `capa-duo.jpg`, `abertura.jpg`, `<foto>.jpg`; `public/tratadas/retrato-pb.jpg`; `public/tratadas/inicio-figura.webp`; `public/tratadas/videos/<id>.jpg`; `public/marca/grao.png`, `mancha-{topo,baixo,esq,dir}.jpg`; `public/marca/har-escuro.svg`, `har-branco.svg`

**Interfaces:**
- Produces: caminhos acima, usados pelos componentes. Galeria: foto de índice par em P&B, ímpar em duotone, mesmo nome do original (`/tratadas/<slug>/<nome>.jpg`). Abertura da obra: duotone da foto definida em `ABERTURA = {'gerundio': '04.jpg'}`, senão `cover.jpg`.

- [ ] **Step 1:** Copiar `tratar-fotos.py` e acrescentar `main()` que percorre `data/portfolio.json` (capa + fotos), o retrato, a figura do início (`figura_com_rastro` com a máscara), o pôster do vídeo local (`gerundio/08.jpg` em P&B), o grão e as quatro manchas 1440×900.
- [ ] **Step 2:** Rodar `python3 scripts/tratar-fotos.py` (de dentro de `scripts/`, sem `-I`, numpy e Pillow do usuário). Esperado: `ok` e os arquivos em `public/tratadas` e `public/marca`.
- [ ] **Step 3:** Conferir uma folha de contato das tratadas (P&B levemente quente; duotone névoa limão com a pele normal; figura com borda limpa e rastro).
- [ ] **Step 4:** Copiar `../logos/har-escuro.svg` e `har-branco.svg` para `public/marca/`.
- [ ] **Step 5:** Commit `feat: fotos tratadas com as rampas da marca, grão, manchas e logos`.

### Task 2: Base da marca (tokens, letra, grão, transição, LinhaCorpo)

**Files:**
- Modify: `app/globals.css` (todo), `app/layout.tsx` (fonte e classes do body), `components/PageTransition.tsx` (só opacidade)
- Create: `components/marca/LinhaCorpo.tsx`

**Interfaces:**
- Produces: classes `titulo`, `rotulo`, `corrido`, `fio`, `mancha-deriva`, `zoom-lento`, `linha-entra`, `surge`; cores Tailwind `grafite`, `offwhite`, `papel`, `cinza-claro`, `cinza`, `marca`.
- Produces: `LinhaCorpo({ tracos: {x:number,y:number}[][], cabeca: {x:number,y:number}, rotulo?: string, entra?: boolean, cor?: string, className?: string })`, com coordenadas em % da caixa pai (que precisa ser `relative`).

```css
/* app/globals.css (trecho central) */
@theme {
  --color-grafite: #1C1C1C; --color-offwhite: #F2F0EC; --color-papel: #ECEAE4;
  --color-cinza-claro: #CFCDC7; --color-cinza: #4A4946; --color-marca: #BFC566;
}
body::after { content:''; position:fixed; inset:0; pointer-events:none; z-index:200;
  background:url(/marca/grao.png); background-size:256px; mix-blend-mode:overlay; }
.titulo { font-stretch:62%; font-weight:800; text-transform:uppercase; letter-spacing:.3em; line-height:1.05; }
.rotulo { font-stretch:62%; font-weight:800; text-transform:uppercase; letter-spacing:.14em; font-size:14px; line-height:1.3; }
.corrido { font-stretch:100%; font-weight:400; font-size:17px; line-height:1.3; text-align:left; }
```

```tsx
// components/marca/LinhaCorpo.tsx (interface)
<svg viewBox="0 0 100 100" preserveAspectRatio="none">
  <polyline points="..." stroke="#BFC566" strokeWidth={4} vectorEffect="non-scaling-stroke" pathLength={1} />
</svg>
<span /* bolinha 28 px */ style={{ left: `${cabeca.x}%`, top: `${cabeca.y}%` }} />
<span className="rotulo" style={{ left: `${cabeca.x}%`, top: `calc(${cabeca.y}% + 32px)` }} />
```

- [ ] **Step 1:** Escrever `globals.css`, `LinhaCorpo.tsx`, trocar Barlow por Archivo (`Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo-var' })`) e `PageTransition` para `{opacity:0} → {opacity:1}`.
- [ ] **Step 2:** `npm run build`. Esperado: build sem erro (as páginas ainda usam classes antigas, que só deixam de ter estilo).
- [ ] **Step 3:** Commit `feat: base da marca HelenoAr (cores, Archivo, grão, linha-corpo)`.

### Task 3: Navegação nos cantos + seletor de idioma

**Files:** Modify `components/Header.tsx`, `components/LanguageSwitcher.tsx`

- Notebook: HAr fixo no alto à esquerda (link para o início), idiomas no alto à direita, menu em rótulos embaixo à esquerda sobre faixa grafite em degradê. Item ativo em limão.
- Celular: tudo no alto (HAr à esquerda; idiomas e menu à direita), para nada ficar sobre o corpo na abertura.
- [ ] Implementar, `npm run build`, captura 1440×900 e 390×844 de `/cv`, commit `feat: navegação nos cantos`.

### Task 4: Início (C3 · pela base)

**Files:** Modify `app/page.tsx`, `data/home.json`

- Palco notebook (`width: min(100vw, 160svh); aspect-ratio: 16/10; container-type: inline-size`), ancorado embaixo e centralizado, com as posições da prancha convertidas para %: nome `left 6.667% top 16.667% font-size 14.583cqw line-height 1.3`; figura `left 13.889% top 46.667% width 79.167%`; linha `(100.7,33.3)→(91.5,21.8)`, cabeça `(88.75,18.44)`, rótulo do menu "Início"; funções `left 7.64% bottom 9.33%`.
- Palco celular (`aspect-ratio: 390/844`), com o nome a 14.87cqw, as funções acima do nome e a figura entrando pela base. Ajustar até a cabeça tocar só o pé das letras.
- `home.json`: funções aprovadas nos 4 idiomas.
- [ ] Implementar, capturas 1440×900, 1280×800, 1920×1080, 390×844, conferir legibilidade do nome, commit `feat: abertura do início (pela base)`.

### Task 5: Currículo

**Files:** Modify `components/CVContent.tsx`, `data/cv-{pt,en,es,fr}.json` (só `sections.about.bio`: caixa normal, mesmas palavras, nomes próprios com inicial maiúscula)

- Abertura (altura da tela): mancha de baixo, primeiro número das estatísticas gigante em limão com o rótulo, linha vinda do topo até a bolinha com o rótulo do menu, coluna com título "Sobre mim", nome · pronomes, 1º parágrafo da bio, prêmios em fios.
- Seção seguinte: retrato P&B exatamente na metade direita; à esquerda, 2º parágrafo, as outras três estatísticas e os contatos.
- Demais seções em grade fixa com fios; subtítulos em rótulo limão; sem estrela, travessão rosa ou caixa com borda.
- [ ] Implementar, capturas, commit `feat: currículo na identidade HelenoAr`.

### Task 6: Portfólio e obra

**Files:** Modify `components/PortfolioGrid.tsx`, `components/WorkGallery.tsx`, `app/portfolio/[slug]/page.tsx`

- Portfólio: título + linha com rótulo; mural sem espaço (1/2/3 colunas; a 1ª capa ocupa 2 colunas no md e no lg, e a última ocupa 2 no lg, fechando 5 linhas de 3); capa P&B, no foco a duotone aparece por opacidade.
- Obra: abertura com a foto `abertura.jpg` inteira e sombra do lado do texto, título vertical inteiro (sem tocar o HAr), linha descendo do topo até a bolinha com rótulo, crédito, descrição (só onde existe no currículo, por idioma) e links anterior/próxima. Celular: foto na metade de cima e título horizontal. Galeria em colunas sem espaço com as tratadas; lightbox grafite com contador em rótulo.
- [ ] Implementar, capturas de `/portfolio` e `/portfolio/gerundio`, commit `feat: portfólio e obra na identidade HelenoAr`.

### Task 7: Vídeos

**Files:** Modify `components/VideosList.tsx`

- Vídeo escolhido em cima (60% da altura), bloco limão embaixo com título em grafite, descrição e lista dos três para trocar. Linha da borda direita até a bolinha com rótulo. Vídeo local com pôster P&B.
- [ ] Implementar, capturas, commit `feat: vídeos com bloco limão`.

### Task 8: Fechamento

**Files:** Modify `CLAUDE.md` (seção Design System), remover `public/hero-bg.jpg` do uso (fica no disco).

- [ ] `npm run lint` e `npm run build` limpos.
- [ ] Capturas das quatro telas em 1440×900 e 390×844, checklist da diretriz §1.
- [ ] Commit `docs: design system HelenoAr no CLAUDE.md`, push do ramo, prévia da Vercel.
