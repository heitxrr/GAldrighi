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

## Painel de edição (Sanity, em teste)

Pelo painel do Sanity (pasta `studio/`, projeto `e43jo4a0`, dataset público `production`) dá para editar:

- horários;
- serviços, com preço, tempo e etapas;
- pacotes;
- antes e depois;
- perguntas frequentes;
- todas as fotos: abertura, diferenciais, galeria, fundos e chamada final.

Continuam só no `site.ts`: textos de abertura, textos dos diferenciais, passos, portes e multiplicadores, e os contatos.

- **Ligar:** crie `.env.local` com `SANITY_PROJECT_ID=e43jo4a0` e `SANITY_DATASET=production`. Sem essas variáveis, o site usa só o `src/data/site.ts`.
- **Como funciona:** o `vite-sanity.ts` busca o conteúdo publicado na hora do build (e a cada recarga no `npm run dev`). O que vier do Sanity substitui o que está no `site.ts`. Se o Sanity falhar durante o build, o build falha de propósito, para não publicar conteúdo antigo por cima do que o cliente editou.
- **Abrir o painel:** `cd studio && npm run dev`, em http://localhost:3333.
- **Fotos do Sanity:** no build, cada foto é baixada do Sanity (800 e 1600 px; 2400 px na foto principal) e publicada junto com o site em `/fotos/cms/`. O visitante nunca acessa o Sanity, então o tráfego fica na hospedagem e não gasta a cota mensal do Sanity. No `npm run dev` as fotos vêm direto do CDN do Sanity. O ponto de foco marcado no painel vira o `object-position`.
- **Preencher o painel com o conteúdo do `site.ts`:** `cd studio && npx sanity exec scripts/seed.ts --with-user-token`. O comando só cria o que ainda não existe, sem sobrescrever edições. Os dados vêm de `studio/scripts/seed-dados.json`.
- **Galeria:** precisa de exatamente 8 fotos, porque o mosaico depende disso. Com outra quantidade, o site usa a galeria do `site.ts`.
- **Na Cloudflare:** defina as duas variáveis no build. No Sanity, crie um webhook que chame o deploy hook da Cloudflare Pages ao publicar.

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
