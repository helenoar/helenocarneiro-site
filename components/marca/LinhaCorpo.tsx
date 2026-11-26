// Linha-corpo da HelenoAr (diretriz 3): a linha sempre termina na bolinha (a cabeca),
// e o rotulo fica centralizado 32 px abaixo do centro dela, repetindo o nome da tela.
// Coordenadas em % da caixa pai, que precisa ser `relative`.
// Os tracos esticam com a caixa (SVG sem proporcao fixa), mas a espessura fica em 4 px
// e a bolinha e o rotulo sao HTML, entao nunca deformam.

type Ponto = { x: number; y: number }

interface Props {
  tracos: Ponto[][]
  cabeca: Ponto
  rotulo?: string
  /** a linha entra devagar (so na abertura do site) */
  entra?: boolean
  /** cor da linha; a bolinha e sempre a cor da marca */
  cor?: string
  corRotulo?: string
  className?: string
}

export default function LinhaCorpo({
  tracos,
  cabeca,
  rotulo,
  entra = false,
  cor = '#BFC566',
  corRotulo = '#F2F0EC',
  className = '',
}: Props) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 z-20 ${entra ? 'linha-entra' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 h-full w-full overflow-visible"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {tracos.map((t, i) => (
          <polyline
            key={i}
            className="tr"
            points={t.map((p) => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke={cor}
            strokeWidth={4}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <span
        className="surge absolute block h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-marca"
        style={{ left: `${cabeca.x}%`, top: `${cabeca.y}%` }}
      />
      {rotulo && (
        <span
          className="surge rotulo absolute w-40 -translate-x-1/2 text-center"
          style={{ left: `${cabeca.x}%`, top: `calc(${cabeca.y}% + 32px)`, color: corRotulo }}
        >
          {rotulo}
        </span>
      )}
    </div>
  )
}
