// Catálogo da agenda Cashbarber (13/12/2026). Preço muda lá: revisar aqui quando mudar.
// "a partir de" = preço inicial; o valor final depende do cabelo.

export type Servico = { nome: string; preco: number; desc?: string; aPartir?: boolean; emAlta?: boolean };

export const catalogo: { grupo: string; itens: Servico[] }[] = [
  {
    grupo: "Cortes",
    itens: [
      { nome: "Combo Supremo", preco: 60, desc: "Corte + barba", emAlta: true },
      { nome: "Corte", preco: 40, emAlta: true },
      { nome: "Raspa na máquina", preco: 25 },
      { nome: "Pezinho", preco: 15 },
      { nome: "Freestyle", preco: 5, aPartir: true },
    ],
  },
  {
    grupo: "Barba",
    itens: [
      { nome: "Barboterapia Premium", preco: 65, emAlta: true },
      { nome: "Barba", preco: 35, emAlta: true },
      { nome: "Hidratação na barba", preco: 25 },
      { nome: "Pintura de barba", preco: 30, aPartir: true },
      { nome: "Bigode", preco: 5 },
    ],
  },
  {
    grupo: "Cor e química",
    itens: [
      { nome: "Platinado", preco: 95, aPartir: true, emAlta: true },
      { nome: "Luzes", preco: 80, aPartir: true },
      { nome: "Progressiva", preco: 80, aPartir: true },
      { nome: "Pintura de cabelo", preco: 30, aPartir: true },
      { nome: "Alisamento", preco: 30, aPartir: true },
      { nome: "Banho de brilho", preco: 30, aPartir: true },
      { nome: "Shampoo tinta", preco: 20, aPartir: true },
    ],
  },
  {
    grupo: "Tratamentos e cuidados",
    itens: [
      { nome: "Hidratação com ozônio", preco: 30, emAlta: true },
      { nome: "Hidratação", preco: 20 },
      { nome: "Limpeza anti-caspa", preco: 15 },
      { nome: "Limpeza de pele", preco: 90, aPartir: true },
      { nome: "Limpeza facial", preco: 30 },
      { nome: "Sobrancelha", preco: 10 },
      { nome: "Depilação", preco: 10 },
    ],
  },
];

export const brl = (v: number) => `R$ ${v.toFixed(2).replace(".", ",")}`;

/** Preço curto de um serviço do catálogo (ex.: "R$ 40"), para legendas. */
export function precoDe(nome: string) {
  const it = catalogo.flatMap((g) => g.itens).find((i) => i.nome === nome);
  if (!it) throw new Error(`Serviço fora do catálogo: ${nome}`);
  return `R$ ${it.preco}`;
}
