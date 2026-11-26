# CLAUDE.md — Site Heleno Carneiro

Site pessoal de Heleno Carneiro em Next.js 16 (App Router) + Tailwind v4 + Framer Motion. Deploy automático na Vercel via GitHub (`helenoar/helenocarneiro-site`).

## Como atualizar conteúdo

Toda atualização de conteúdo é feita editando os arquivos JSON em `/data/`. Após editar, fazer `git add` + `git commit` + `git push` e a Vercel faz deploy automático.

### Currículo (4 idiomas)
Edite os arquivos em `/data/cv-pt.json`, `cv-en.json`, `cv-es.json`, `cv-fr.json`.

Cada arquivo tem a estrutura:
- `sections.cover` — nome, subtítulo, contatos
- `sections.about` — bio e estatísticas
- `sections.choreography` — obras como coreógrafo
- `sections.teaching` — docência
- `sections.performance` — obras como intérprete
- `sections.training` — formação e técnicas
- `sections.workshops` — oficinas e residências
- `sections.festivals` — festivais internacionais
- `sections.showreel` — links de vídeo

### Portfólio
Edite `/data/portfolio.json`. Para adicionar uma obra nova:
1. Adicione as fotos em `/public/portfolio/[slug]/`
2. A primeira foto deve se chamar `cover.jpg` e também aparecer como `01.jpg`
3. Adicione um objeto no array de `portfolio.json` com `slug`, `title`, `credit`, `creditEn`, `photos`

### Vídeos
Edite `/data/videos.json`. Cada item tem `id`, `label`, `youtubeId`, `description`.
O `youtubeId` é a parte final da URL do YouTube (ex: `HprkrE2l024` de `youtu.be/HprkrE2l024`).

### Dados da home
Edite `/data/home.json` para mudar nome, subtítulo ou contatos na página inicial.

Estrutura do `home.json`:
```json
{
  "name": "Heleno Carneiro",
  "subtitles": {
    "pt": "...",
    "en": "...",
    "es": "...",
    "fr": "..."
  },
  "contact": { "instagram": "...", "instagramUrl": "...", "email": "..." }
}
```
O subtítulo é exibido no idioma ativo do store — **não usar `subtitlePt` ou `subtitle` (campos removidos)**.

## Idiomas

O switcher PT/EN/ES/FR aparece no header em **todas as páginas** (não só em `/cv`). O idioma ativo vem do Zustand store em `lib/language-store.ts` (padrão: `pt`).

Os itens do nav (`CURRÍCULO / CV / PORTAFOLIO...`) são traduzidos via `/data/nav.json`.

## Design System (identidade HelenoAr, desde 26/11/2026)
Fonte única das regras: `../claude/DIRETRIZ-HelenoAr.md` (Central HelenoAr > Marca HelenoAr). Ler antes de mexer no visual. Especificação e plano do rebranding em `docs/superpowers/`.

- Cores (Tailwind, `app/globals.css`): `grafite` #1C1C1C (fundo), `offwhite` #F2F0EC, `papel` #ECEAE4, `cinza-claro` #CFCDC7, `cinza` #4A4946 e `marca` #BFC566 (limão, a única cor da família neste site). Nada de rosa, neon ou preto puro.
- Letra: Archivo (`next/font`, eixo `wdth`). Classes: `titulo` (62%, 800, caixa-alta, 0,3 em), `rotulo` (62%, 800, 0,14 em), `corrido` (texto, 17 px, entrelinha 1,3, à esquerda), `nome` (600), `fio` (linha fina entre itens).
- Linha-corpo: `components/marca/LinhaCorpo.tsx`. A linha sempre termina na bolinha; o rótulo fica embaixo dela. Nunca corta texto nem logo.
- Fotos: o site usa só as tratadas em `public/tratadas/` (P&B e duotone limão a 50%, com grão). Foto nova numa obra: colocar em `public/portfolio/<slug>/` e rodar `cd scripts && python3 tratar-fotos.py` (precisa de numpy e Pillow). Nunca usar filtro CSS no lugar das rampas.
- Início: o nome passa atrás da figura recortada (`public/tratadas/inicio-figura.webp`), sempre legível. Para trocar a foto, gerar a máscara com `scripts/recorte.swift` e conferir que nenhuma letra some.
- Movimento: só opacidade entre telas; a linha entra devagar só na abertura; a mancha deriva devagar.

## Deploy
```bash
git add .
git commit -m "content: [descrição da mudança]"
git push origin main
```
O site atualiza automaticamente em ~1 minuto após o push.
