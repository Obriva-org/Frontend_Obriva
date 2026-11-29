import type { CSSProperties } from "react";

/*
 * Ilustração da página 404: um alçado de obra em traço técnico que se desenha
 * linha a linha, uma grua cujo gancho balança com a placa "404" e um carimbo
 * "Folha em falta". Só CSS (classes nf-* em globals.css); sem animação quando
 * o sistema pede movimento reduzido.
 */

/** Atraso de cada traço, para se desenharem por ordem. */
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function ConstructionDrawing() {
  return (
    <figure className="relative mx-auto w-full max-w-xl">
      <svg
        viewBox="0 0 480 400"
        role="img"
        aria-labelledby="nf-title"
        className="h-auto w-full text-brand-navy"
        fill="none"
        stroke="currentColor"
        strokeLinecap="square"
      >
        <title id="nf-title">
          Desenho de um prédio em construção e de uma grua que segura uma placa com o número 404
        </title>

        {/* Terreno */}
        <path pathLength={1} className="nf-draw" style={d(0)} strokeWidth={2.5} d="M20 360 H460" />
        <path
          pathLength={1}
          className="nf-draw"
          style={d(0.2)}
          strokeWidth={1}
          strokeOpacity={0.4}
          d="M30 368 l8 8 M60 368 l8 8 M90 368 l8 8 M120 368 l8 8 M150 368 l8 8 M180 368 l8 8 M210 368 l8 8 M240 368 l8 8 M270 368 l8 8 M300 368 l8 8 M330 368 l8 8 M360 368 l8 8 M390 368 l8 8 M420 368 l8 8"
        />

        {/* Prédio: pilares e lajes dos pisos já construídos */}
        <g strokeWidth={2}>
          <path pathLength={1} className="nf-draw" style={d(0.3)} d="M60 360 V250" />
          <path pathLength={1} className="nf-draw" style={d(0.4)} d="M130 360 V250" />
          <path pathLength={1} className="nf-draw" style={d(0.5)} d="M200 360 V250" />
          <path pathLength={1} className="nf-draw" style={d(0.6)} d="M270 360 V250" />
          <path pathLength={1} className="nf-draw" style={d(0.8)} strokeWidth={3} d="M52 305 H278" />
          <path pathLength={1} className="nf-draw" style={d(1)} strokeWidth={3} d="M52 250 H278" />
        </g>

        {/* Vãos (janelas) */}
        <g strokeWidth={1.25} strokeOpacity={0.7}>
          {[
            [75, 320], [145, 320], [215, 320],
            [75, 265], [145, 265], [215, 265],
          ].map(([x, y], i) => (
            <rect
              key={`${x}-${y}`}
              pathLength={1}
              className="nf-draw"
              style={d(1.1 + i * 0.08)}
              x={x}
              y={y}
              width={40}
              height={26}
            />
          ))}
        </g>

        {/* Piso em falta: andaime a tracejado */}
        <g className="nf-dashed" style={d(1.5)} strokeWidth={1.25} strokeDasharray="5 5" strokeOpacity={0.55}>
          <path d="M60 250 V195 M130 250 V195 M200 250 V195 M270 250 V195 M52 195 H278" />
          <path d="M60 250 L130 195 M130 250 L200 195 M200 250 L270 195" />
        </g>

        {/* Cota (dimensão) por cima do prédio */}
        <g className="nf-fade" style={d(1.7)} strokeWidth={1} strokeOpacity={0.6}>
          <path d="M60 180 H270 M60 174 V186 M270 174 V186" />
          <text
            x={165}
            y={174}
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize={11}
            fontFamily="var(--font-sans)"
            opacity={0.8}
          >
            PISO 3 — POR CONSTRUIR
          </text>
        </g>

        {/* Grua: torre em treliça */}
        <g strokeWidth={1.75}>
          <path pathLength={1} className="nf-draw" style={d(0.4)} d="M350 360 V60" />
          <path pathLength={1} className="nf-draw" style={d(0.5)} d="M372 360 V60" />
          <path
            pathLength={1}
            className="nf-draw"
            style={d(0.8)}
            strokeWidth={1}
            d="M350 360 L372 330 L350 300 L372 270 L350 240 L372 210 L350 180 L372 150 L350 120 L372 90 L350 60"
          />
          {/* Lança e contra-lança */}
          <path pathLength={1} className="nf-draw" style={d(1)} d="M110 60 H430" />
          <path pathLength={1} className="nf-draw" style={d(1.1)} d="M110 74 H430" />
          <path
            pathLength={1}
            className="nf-draw"
            style={d(1.3)}
            strokeWidth={1}
            d="M110 74 L130 60 L150 74 L170 60 L190 74 L210 60 L230 74 L250 60 L270 74 L290 60 L310 74 L330 60 L350 74 M372 74 L392 60 L412 74 L430 60"
          />
          {/* Topo da torre e tirantes */}
          <path pathLength={1} className="nf-draw" style={d(1.4)} strokeWidth={1.25} d="M361 60 V30 M361 30 L120 60 M361 30 L430 60" />
          {/* Cabine e contrapeso */}
          <rect pathLength={1} className="nf-draw" style={d(1.5)} x={372} y={76} width={22} height={18} />
          <rect x={404} y={76} width={26} height={24} className="nf-fade" style={d(1.6)} fill="currentColor" fillOpacity={0.85} stroke="none" />
          {/* Carro da lança */}
          <rect x={190} y={72} width={20} height={6} className="nf-fade" style={d(1.7)} fill="currentColor" stroke="none" />
        </g>

        {/* Cabo, gancho e placa: balançam a partir do carro */}
        <g className="nf-fade" style={d(1.9)}>
          <g className="nf-swing">
            <path strokeWidth={1.25} d="M200 78 V196" />
            <path strokeWidth={2} d="M200 196 v6 a6 6 0 1 1 -6 6" />
            <path strokeWidth={1.25} d="M200 204 L162 226 M200 204 L238 226" />
            <rect
              x={150}
              y={226}
              width={100}
              height={52}
              fill="var(--color-brand-gold)"
              stroke="currentColor"
              strokeWidth={2}
            />
            <text
              x={200}
              y={263}
              textAnchor="middle"
              fill="currentColor"
              stroke="none"
              fontSize={32}
              fontWeight={600}
              fontFamily="var(--font-serif)"
            >
              404
            </text>
          </g>
        </g>
      </svg>

      {/* Carimbo */}
      <div
        aria-hidden
        className="nf-stamp absolute top-[24%] left-[1%] border-2 border-red-700/80 px-2 py-1 sm:border-[3px] sm:px-3 sm:py-1.5 text-center text-red-700/85"
      >
        <p className="text-[0.5rem] font-bold uppercase tracking-[0.2em] sm:text-[0.65rem]">Folha em falta</p>
        <p className="font-serif text-sm leading-tight font-semibold sm:text-lg">Ref. 404</p>
      </div>
    </figure>
  );
}
