/*
  "Junior" escrito à mão na abertura (Mrs Saint Delafield, a letra do bordado da capa). A caneta é uma máscara:
  traços grossos que seguem o miolo das letras e revelam a tinta por onde passam. Cada item de TRACOS é uma
  descida da caneta, na ordem e no sentido de quem escreve. Trocou fonte, tamanho ou posição do texto: os pontos
  precisam ser refeitos (skill biolink, references/assinatura-ferramentas.js).
*/

const NOME = "Junior";

const TRACOS: number[][] = [
  // J: voluta, da cauda do meio até a bandeira no alto
  [112.5, 90.8, 104, 96.5, 95.8, 100, 87.8, 102, 80, 103, 69.5, 102.5, 60.8, 100.3, 56, 96.3, 50, 90, 48.8, 83.8, 49.3,
   77.3, 52, 69, 57.3, 59.8, 64.3, 51, 72.5, 42.8, 82.3, 35.3, 95.5, 27.8, 112.8, 21.3, 130.3, 18, 134.8, 19.5, 138.5,
   17, 141, 14.5, 147.8, 7.8, 151.5, 5.8],
  // J: haste descendo, laço de baixo, subida e laço da direita
  [151.5, 5.8, 145.5, 10, 141, 15, 134, 22, 126.8, 31, 110, 56, 103, 66, 98.3, 75.3, 91, 87.3, 84, 101, 79, 109, 67,
   129.8, 51.5, 154, 44.5, 162.8, 34, 172.3, 24, 174.8, 19.5, 173.3, 16, 169.8, 14, 164, 13.5, 156, 14, 147, 17.8,
   136.3, 21.8, 129, 27.3, 121.5, 38.8, 109.5, 53.8, 96.5, 62.8, 91, 72, 85, 93.8, 71.8, 101.5, 69, 105.3, 63.3, 109,
   60, 114.5, 59.5, 123.5, 53.8, 134.8, 45.5, 143.8, 37.5, 146.3, 34.3, 148.8, 28.8, 148.8, 22.8, 146.8, 20, 142, 18,
   137, 18],
  // u: primeira perna e subida para a segunda
  [122.5, 93.5, 110, 106.8, 106.8, 111.8, 106, 115.8, 107.5, 116.5, 111.5, 115.5, 124.3, 106.5, 129, 106.3, 139, 95],
  // u: segunda perna e subida para o n
  [139, 95, 129, 106.5, 126.3, 113.3, 125.5, 118, 131.3, 118, 145, 109.3, 160, 98.5, 167.5, 92.3, 172, 90, 176, 89],
  // n: primeira perna
  [176, 89, 171.8, 92.3, 170.8, 96, 160.3, 110.3, 158.8, 115.3, 155.8, 118.8],
  // n: arco, segunda perna e subida para o i
  [158.3, 116, 163.3, 114.5, 190.5, 94.8, 196.5, 94, 193.5, 99.8, 184.5, 111.5, 183, 116.8, 183.5, 118.8, 189.3, 118,
   192.5, 116.5, 205.8, 107.5, 213.3, 101.5, 217.5, 101.5, 224, 94.5],
  // i e a ligação até o o
  [224, 94.5, 219.3, 100, 216.8, 104.3, 212.8, 111.3, 211.5, 117.3, 212.3, 118.5, 215, 118.5, 219, 117.3, 232.8, 108,
   236.5, 108.3, 242.3, 101.5, 245.5, 99.3],
  // o (anti-horário) e a ligação até o alto do r
  [245.5, 99.3, 240, 103, 236.3, 108.5, 235.3, 116, 237.5, 119, 245, 117.8, 251.8, 112, 255.3, 108, 258.8, 101.5, 260.8,
   95.3, 261, 87.8, 259.5, 84, 257, 81.5, 254, 80, 248.8, 80.3, 247, 81, 244.8, 83.5, 243.5, 91, 245.8, 99.5, 251.5,
   106.3, 256, 108.5, 264.3, 107.8, 269.8, 105.5, 276.3, 101.5, 289.3, 90.8, 289.8, 86.8, 293.3, 82.5, 296, 79.5],
  // r e o rabisco final
  [289.3, 91, 291.5, 94.5, 292, 99, 281, 111.3, 280, 116, 281.3, 117.8, 286, 117.3, 291.8, 114.3, 318, 95],
  // pingo do i
  [232, 83, 236.5, 77.5],
];

const INICIO = 0.3; // s
const VELOCIDADE = 420; // unidades do viewBox por segundo, caneta no papel
const NO_AR = 2; // caneta no ar anda esse tanto mais rápido
const LEVANTA = 0.05; // s mínimos de cada levantada

const comprimento = (p: number[]) => {
  let s = 0;
  for (let i = 2; i < p.length; i += 2) s += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]);
  return s;
};

let relogio = INICIO;
const tracos = TRACOS.map((p, i) => {
  if (i) {
    const a = TRACOS[i - 1];
    relogio += LEVANTA + Math.hypot(p[0] - a[a.length - 2], p[1] - a[a.length - 1]) / (VELOCIDADE * NO_AR);
  }
  const dur = Math.max(comprimento(p) / VELOCIDADE, 0.08);
  const t = { d: "M" + p.join(" "), delay: relogio, dur, largura: 13 };
  relogio += dur;
  return t;
});
/** Quando a caneta termina: a tinta inteira entra por cima para cobrir qualquer fresta da máscara. */
const FIM_DA_ASSINATURA = relogio;

export function Assinatura({ className = "" }: { className?: string }) {
  const texto = (
    <text x="158" y="120" textAnchor="middle" fontSize="150">
      {NOME}
    </text>
  );
  return (
    <svg aria-hidden="true" viewBox="0 0 330 180" className={`signature overflow-visible ${className}`}>
      <defs>
        <mask id="tinta-junior" maskUnits="userSpaceOnUse" x="0" y="0" width="330" height="180">
          <g className="pena" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
            {tracos.map((t) => (
              <path
                key={t.d}
                d={t.d}
                pathLength={1}
                strokeWidth={t.largura}
                style={{ animationDelay: `${t.delay.toFixed(2)}s`, animationDuration: `${t.dur.toFixed(2)}s` }}
              />
            ))}
          </g>
        </mask>
      </defs>
      <g mask="url(#tinta-junior)">{texto}</g>
      <g className="tinta-final" style={{ animationDelay: `${FIM_DA_ASSINATURA.toFixed(2)}s` }}>
        {texto}
      </g>
    </svg>
  );
}
