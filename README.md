# Barbershop Junior · Links

Link da bio do Instagram [@barbershop_juniorr](https://www.instagram.com/barbershop_juniorr/). Next.js + Tailwind, uma rota só (`/links`; a raiz redireciona para ela).

- Dados da barbearia: `lib/site.ts`
- Página: `app/links/page.tsx`
- Vídeo do hero com a música (começa mudo, botão "Ativar som"): `components/hero-video.tsx`, arquivo em `public/video/junior-hero.mp4`

## Pendências

- Número do WhatsApp em `lib/site.ts` (sem ele, os atalhos abrem o Direct do Instagram).
- Logo oficial (selo dourado) no lugar da marca em texto.
- Confirmar com o Junior as dicas do cartão "Corte sempre em dia" e se os planos mensais estão ativos.

```bash
npm install
npm run dev   # http://localhost:3000/links
```
