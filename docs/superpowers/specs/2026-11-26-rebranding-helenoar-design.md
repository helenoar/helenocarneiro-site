# Rebranding HelenoAr · site Heleno Carneiro

Data: 26/11/2026 · Ramo: `rebranding-helenoar` · Aprovado pelo Heleno em 3 rodadas (prancha: https://claude.ai/artifact/RpeoLUvtkHjSeikHkYmK4C).

## Objetivo
Trocar a cara do site para a identidade HelenoAr (diretriz v4.9 em `../claude/DIRETRIZ-HelenoAr.md`), sem mudar conteúdo, estrutura de páginas nem idiomas. O site continua com início, currículo, portfólio (13 obras + galeria) e vídeos, em PT, EN, ES e FR.

## Fora do escopo
- Textos novos. A única mudança de texto aprovada é a linha de funções do início (abaixo) e a bio do currículo passar de caixa-alta para caixa normal, sem mudar palavras.
- Novas páginas, novas seções, CMS, analytics.
- Publicar em `main`. Tudo fica no ramo e vai para uma prévia da Vercel. O merge só acontece com a aprovação do Heleno.

## Sistema visual (valores da diretriz, sem improvisar)
- Cor da marca: limão #BFC566 (única cor da família no site). Base: grafite #1C1C1C, off-white #F2F0EC, papel #ECEAE4, cinza claro #CFCDC7, cinza #4A4946. Saem o rosa #FF006E, a Barlow e a Barlow Condensed.
- Letra: Archivo via `next/font/google` com o eixo `wdth`. Título: largura 62%, peso 800, caixa-alta, espaçamento 0,3 em. Rótulo: 62%, 800, 0,14 em. Texto corrido: Archivo regular, caixa normal, à esquerda, entrelinha 1,3, no mínimo 16 px, nomes em 600.
- Grão: textura de ruído gaussiano (desvio 9, meia resolução ampliada) em `public/marca/grao.png`, aplicada por cima de toda a página em `overlay`.
- Mancha: imagens geradas com a rampa exata (`public/marca/mancha-*.jpg`), entrando por uma borda, com deriva lenta (24 s, alternada).
- Fotos: todas tratadas com as rampas exatas (P&B e duotone limão a 50%) por um script (`scripts/tratar-fotos.py`), gerando arquivos em `public/tratadas/`. O site usa só as tratadas, misturando P&B e duotone.
- Linha-corpo: SVG na postura HelenoAr, terminando na bolinha limão, com rótulo centralizado 32 px abaixo, repetindo o nome da tela. Muda de tela para tela (linha única curta onde há foto). Nunca corta texto nem logo.
- Logos: kit v6 (`public/marca/har-*.png`, `helenoar-*.png`), -branco sobre foto, -escuro no grafite.

## Telas
### Início (aprovado: C3 · pela base, rodada 3)
- Grafite + mancha vinda do topo. Nome "HELENO / CARNEIRO" gigante em limão (0,3 em), em duas linhas.
- Figura: foto Gerúndio 09 (correndo), duotone limão a 50%, recortada pela silhueta com o rastro do movimento (`figura_com_rastro`), entrando pela base. O nome fica entre o fundo e a figura: a cabeça cobre só o pé do "E". Nenhuma letra some.
- Composição num "palco" com proporção fixa (16:10 no notebook), ancorado embaixo, para a relação entre letras e figura não mudar com o tamanho da tela. No celular, composição própria (nome em cima, figura pela base), com a mesma regra de legibilidade.
- Linha única curta entrando pela borda direita até a bolinha, rótulo "Início". HAr no alto à esquerda. Funções embaixo: "Bailarino · Ator · Pesquisador do movimento · Coreógrafo" (EN, ES, FR aprovados: "Dancer · Actor · Movement researcher · Choreographer", "Bailarín · Actor · Investigador del movimiento · Coreógrafo", "Danseur · Acteur · Chercheur du mouvement · Chorégraphe").
- Movimento: a linha entra devagar só aqui (2,2 s), a mancha deriva e a figura faz zoom lento. Respeita `prefers-reduced-motion`.

### Navegação (todas as telas)
Cantos, como na diretriz: HAr no alto à esquerda (link para o início), menu em rótulos embaixo à esquerda, idiomas embaixo à direita. Fixos, com uma faixa grafite em degradê embaixo para não brigar com o conteúdo ao rolar. No celular, o menu fica numa barra fixa embaixo.

### Currículo
- Abertura como na prancha: "22" gigante em limão com "Anos de prática", linha vinda do topo até a bolinha com o rótulo "Currículo", coluna com "Sobre mim", nome, pronomes, bio (caixa normal) e prêmios em fios.
- Seções seguintes (coreografia, docência, intérprete, formação, oficinas, festivais, showreel) em grade fixa: título 0,3 em, itens com fios, rótulos em limão só nos subtítulos. Sem estrelas, travessões rosa nem caixas com borda.
- Foto do retrato tratada em P&B.

### Portfólio
- Lista das 13 obras numa grade sem espaço entre as capas (mural só sem espaço, diretriz §8), capas em P&B; no foco/hover, a capa troca para a versão duotone (sem zoom).
- Título da obra em 0,3 em e crédito em texto corrido sobre a área escura da capa.

### Obra
- Abertura como na prancha: foto inteira em duotone com sombra do lado do texto, "TÍTULO" vertical inteiro na borda esquerda (sem cortar letra), linha descendo do topo até a bolinha com o rótulo "Obras", crédito e texto na coluna escura. A descrição só aparece onde existe no conteúdo (Gerúndio, pelo currículo). Na prancha a foto é a Gerúndio 04.
- Galeria embaixo sem espaço entre as fotos, P&B e duotone alternados; ampliação (lightbox) em grafite com contador em rótulo.

### Vídeos
- Vídeo escolhido em cima (60%), bloco limão embaixo (40%) com o título em grafite, a descrição e a lista dos três vídeos para trocar. O vídeo local toca no player; os do YouTube no iframe.

## Regras de foto (decisões do Heleno, 26/11/2026)
- Foto sem fundo só integrada: mesmo grão, mesma rampa, mancha continuando por trás, figura entrando pela borda ou com o rastro. Nunca "recortada e colada".
- Título atrás da figura só legível: recorte pela silhueta, corpo só no pé das letras, em vão ou fresta; nunca uma letra inteira escondida; nunca máscara retangular ou oval.
- Nada de parte do corpo atravessando o título sem função.

## Transições
Só opacidade (sem deslizar nem subir). Troca de página: fade curto. Itens: aparecem por opacidade, sem `y`.

## Verificação
- `npm run build` e `npm run lint` sem erros.
- Capturas em 1440×900, 1280×800, 1920×1080 e 390×844 de cada tela, conferindo: nenhuma letra do nome escondida, linha nunca cortando texto, uma cor de marca, texto nunca sobre o corpo.
- Checklist da seção 1 da diretriz.
- Prévia da Vercel do ramo para o Heleno aprovar.
