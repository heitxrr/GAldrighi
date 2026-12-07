# Garagem Aldrighi · Estética Automotiva (SPA)

Página única em React + Vite para a Garagem Aldrighi, em Jaguariúna, SP. Todos os botões de ação abrem o WhatsApp com a mensagem já preenchida: serviço, pacote ou o orçamento simulado.

## Rodar

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # gera /dist para publicar
npm run preview   # serve o /dist localmente
```

Para testar no celular sem publicar, use um túnel temporário: `cloudflared tunnel --url http://127.0.0.1:4173` (com o `npm run preview` rodando). O host `*.trycloudflare.com` já está liberado no `vite.config.ts`.

Publicado na Vercel em https://garagem-aldrighi-estetica-site.vercel.app (projeto `garagem-aldrighi-estetica-site`). Para republicar: `npx vercel deploy --prod`. Não há backend; qualquer hospedagem estática serve.

Se o endereço mudar (domínio próprio), atualize as URLs absolutas no `index.html` (`og:image`, `og:url`, `canonical` e o `logo`/`url` do JSON-LD). Sem isso, a prévia do link no WhatsApp não aparece.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Preços, serviços, pacotes, portes, FAQ, horários, WhatsApp, endereço | `src/data/site.ts` |
| Cores, fontes, espaçamentos, movimento | `src/styles/tokens.css` (regras em `DESIGN.md`) |
| Fotos | `public/fotos/<nome>-800.webp` e `-1600.webp` |
| SEO (título, descrição, dados estruturados) | `index.html` |

### Antes de publicar

- [ ] Confirmar a tabela de preços com o cliente. Os valores vieram do protótipo anterior, que os marcava como ilustrativos.
- [ ] Trocar as fotos provisórias (Unsplash) pelas fotos reais do estúdio, com o mesmo nome de arquivo nos tamanhos 800 e 1600 px. Depois, apagar `creditosFotos` em `site.ts`.
- [ ] Antes e depois: hoje o "antes" é simulado (arquivos `*-antes-800.webp` e `*-antes-1600.webp` em `public/fotos`). Com fotos reais do mesmo ângulo, substitua esses arquivos e mude `comparacoesSimuladas` para `false` em `site.ts`. Isso remove o aviso de simulação.
- [x] Endereço completo, Instagram e nota do Google em `site.ts` (conferir a nota de tempos em tempos).
- [x] Logo oficial (conceito B, monograma GA) aplicado: ícone vetorizado em `public/brand/icone.svg` e no componente `src/components/Wordmark.tsx`, favicon só com o "GA" em `public/brand/favicon.svg`, PNGs 180/512 para iPhone e buscadores. Se o designer mandar os SVGs originais, basta trocar esses arquivos.

## Regra de negócio do orçamento

`preço final = preço base (hatch) × multiplicador do porte`

| Porte | Multiplicador |
| --- | --- |
| Hatch | 1,00 |
| Sedã | 1,10 |
| SUV | 1,25 |
| Picape | 1,35 |

Serviço com `preco: null` aparece como "sob consulta" e não entra no total. O tempo estimado é a soma das horas de cada serviço. O porte e os serviços marcados ficam salvos no navegador (localStorage), e o catálogo e o simulador compartilham a mesma seleção.

## Estrutura

```
src/
  data/site.ts          conteúdo e regras de negócio
  context/QuoteContext  estado do orçamento (porte + serviços)
  components/           uma seção por arquivo (.tsx + .css)
  hooks/useReveal.ts    animações de entrada por data-reveal
  lib/                  WhatsApp, moeda, horário (aberto/fechado no fuso de SP), GSAP, rolagem
  styles/               tokens e base
```
