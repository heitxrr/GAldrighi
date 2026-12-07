# DESIGN.md - Garagem Aldrighi Estética Automotiva

## Context (from discovery)

- Artifact type: marketing/landing page (SPA de uma página) com um simulador de orçamento embutido
- Positioning: premium técnico, com atendimento próximo de negócio local (Jaguariúna, SP)
- Audience: donos de carro de Jaguariúna e região que querem cuidar bem do carro (lavagem detalhada até polimento e vitrificação). Pesquisam pelo celular.
- Primary action: abrir conversa no WhatsApp com a mensagem já preenchida (serviço, porte ou orçamento)
- Adjectives: preciso, premium, confiável, técnico, próximo
- Visual word translations:
  - preciso -> tipografia condensada com números em mono e tabular, linhas finas, alinhamento rígido
  - premium -> fundo grafite profundo, fotografia com luz dramática, muito respiro em volta dos títulos
  - confiável -> preço "a partir de" e tempo estimado sempre visíveis, horário real, status aberto/fechado calculado
  - técnico -> metáfora da luz de inspeção, rótulos de especificação (porte, multiplicador, duração)
  - próximo -> textos curtos na segunda pessoa, WhatsApp a um toque, nome da cidade no texto
- Aesthetic essence (3 words): estúdio, luz, precisão
- Single-minded proposition: aqui cada detalhe do seu carro é conferido sob a luz certa
- References: admire as fotos de estúdio automotivo (luz recortada no escuro) e a ficha técnica de revistas de carro; avoid o azul elétrico + azul-noite do protótipo concorrente e o layout hero + 3 cards
- Mode: dark, com uma seção clara ("papel") para dar ritmo | Density: balanced
- Constraints: React + Vite, WCAG 2.2 AA, sem backend (WhatsApp via wa.me), fotos provisórias do Unsplash até chegarem as fotos reais

## Aesthetic

- Direction: "Estúdio noturno", o box de detalhamento à noite, sob luz de LED
- Defining trait: tudo é escuro até a luz passar; a luz (o roxo da marca) aparece só onde há ação ou informação importante
- Signature move: **luz de inspeção** no hero. O cursor (ou o dedo, no celular) vira a lâmpada que o detalhista usa para achar riscos: dentro do círculo, a pintura aparece com brilho e contraste reais; fora dele, a foto fica fosca. Sem ponteiro, a luz percorre o carro sozinha num caminho lento.
- Graphic device: o "filete de LED", uma linha lilás de 2px usada como barra de progresso da página, sublinhado ativo e divisor de seção

## Typography

- Display: Archivo Variable (wdth 62-125, wght 100-900) | source: Google Fonts via @fontsource | license: OFL. Usada **expandida** (font-stretch 118%), peso 760, em caixa normal (frase), tracking -0.025em. É o tipo largo das marcas automotivas
- Body: Hanken Grotesk Variable | Google Fonts via @fontsource | OFL. Também faz os números (preços, tempos, multiplicadores) com `tnum` (algarismos tabulares)
- Sem fonte monoespaçada e sem rótulos em caixa alta espaçada. Os dois davam "cara de IA" e foram removidos na revisão de 2026-12-07
- Caixa alta só na marca (logo do cliente: GARAGEM em off-white, ALDRIGHI em lilás (--accent), Archivo expandida 800; "ESTÉTICA AUTOMOTIVA" espaçada embaixo). Ícone (conceito B): selo redondo roxo #6530D1 com anel fino, "GA" em off-white #F2F2F2 (contorno da Archivo expandida 800), sorriso de reflexo e brilho. No favicon (16-32 px) fica só o "GA" no círculo
- Scale: ratio ~1.333, base 16px

| step    | size                          | line-height | use                    |
| ------- | ----------------------------- | ----------- | ---------------------- |
| display | clamp(40px, 4.6vw+19px, 88px) | 1           | CTA final              |
| hero    | clamp(34px, 4.6vw+14px, 92px) | 1           | título do hero         |
| h1      | clamp(34px, 3vw+21px, 64px)   | 1           | títulos de seção       |
| h2      | clamp(28px, 1.6vw+21px, 40px) | 1.05        | subtítulos, cartões    |
| h3      | clamp(21px, 0.5vw+18px, 24px) | 1.1-1.15    | passos, legendas       |
| lead    | 18-21px                       | 1.5         | texto de abertura      |
| body    | 16px                          | 1.6         | texto                  |
| label   | 13px, peso 500                | 1.4         | rótulos e metadados    |

- Títulos de seção numa cor só. O roxo/lilás aparece só no "estúdio" do hero e em estado e ação (CTA, selecionado, preço em destaque)

## Color

- Strategy: o grafite neutro é o fundo do estúdio, e o roxo vem da logo que o cliente já usa no Instagram (núcleo #6530D1, oklch 0.48 0.21 291). Violeta é a faixa mais batida de UI gerada por IA, mas aqui é a identidade real do cliente, então fica. O que evita o clichê: nada de gradiente, roxo só em ação e estado, fundo grafite neutro e off-white sem bege. O roxo da marca é escuro demais para texto no grafite, então há dois papéis: `--accent-fill` (oklch 0.52 0.207 291.6) para botões, selos, check e o botão do WhatsApp, com texto branco (contraste 5.8:1), e `--accent` (lilás oklch 0.76 0.135 292, 8.8:1 no fundo) para texto de destaque, filetes de 2px e anel de foco. Na seção papel: `--accent-on-paper` oklch(0.47 0.2 291.6), 6.3:1.
- Distribution: 70 grafite / 22 off-white e fotografia / 8 roxo
- Palette (role -> OKLCH | hex aprox.):
  - bg: oklch(0.155 0.006 255) | #0b0e11
  - bg-deep: oklch(0.12 0.005 255) | #07090b
  - surface: oklch(0.2 0.008 255) | #15191d
  - surface-2: oklch(0.245 0.01 255) | #1d2227
  - fg: oklch(0.955 0.005 85) | #f2f0eb
  - muted: oklch(0.74 0.012 255) | #a6acb3
  - border: oklch(0.33 0.012 255) | #33393f
  - accent: oklch(0.8 0.15 68) | #f3a742
  - accent-strong (hover): oklch(0.85 0.14 72) | #fdbb5c
  - accent-fg: oklch(0.2 0.03 60) | #20160b
  - paper (seção clara): oklch(0.94 0.006 85) | #ecebe6 ; ink: oklch(0.2 0.01 255) | #16191d ; ink-muted: oklch(0.43 0.012 255) | #555b62
  - success: oklch(0.78 0.14 150) | #5fc98a
  - warning: oklch(0.85 0.15 90) | #e8c547
  - error: oklch(0.68 0.19 25) | #e5534b

## Spacing, radius, shadow

- Spacing base: 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160
- Radius: 4px (cartões, inputs, botões, fotos) e 999px (chips e o botão flutuante)
- Shadow approach: borda definida (1px border). Sem sombra difusa. A única exceção são as sobreposições (menu móvel, lightbox), que usam uma sombra escura transparente e nenhuma borda

## Layout and composition

- Grid: 12 colunas, max 1320px, gutter 24px (desktop) e 16px (mobile), margem lateral clamp(16px, 4vw, 56px)
- Spacing rhythm: 8-16px dentro de grupos, 24-32px entre elementos de um bloco, 128-160px entre seções no desktop e 88-96px no mobile
- Signature layout move: **catálogo de serviços em índice**. Uma lista tipográfica grande à esquerda (nome, duração, preço) e, à direita, uma foto fixa que troca conforme o foco ou hover. Cada linha abre um detalhe com o que está incluído e tem dois CTAs: WhatsApp e "Adicionar ao orçamento", que liga o catálogo ao simulador
- Other moves: hero em palco de tela cheia com a foto em sangria; pacotes em grade assimétrica (destaque maior); o simulador com resumo fixo no desktop; o "como funciona" na seção clara, com linha de progresso guiada pela rolagem
- Density: balanced | Scanning: Z no hero, F no catálogo
- Responsive: mobile-first | breakpoints: 640, 960, 1200

## Components and states

- Button hierarchy: primary (fundo roxo da marca, texto branco) para o WhatsApp e ações finais; secondary (borda 1px off-white e texto claro); tertiary (texto com sublinhado de LED). Estados: hover clareia o fundo (accent-fill-hover) e move a seta 3px; active scale(0.97); focus anel de 2px lilás com 3px de offset via box-shadow; disabled com opacidade 0.4 e cursor not-allowed
- Chips (filtros): pill, borda 1px; o selecionado usa fundo off-white e texto escuro, com aria-pressed
- Selectable tiles (porte, serviços): borda 1px; o selecionado tem borda lilás e check roxo e um marcador de check (não depende só da cor), com role checkbox/radio
- Inputs: só seleção, não há formulário de texto. A validação fica no simulador: "Escolha pelo menos um serviço" aparece inline, ao lado do botão desabilitado
- Tables: as linhas do resumo do orçamento têm o texto alinhado à esquerda e os valores à direita, com tabular-nums e separador de 1px
- Overlays: menu móvel (sheet de cima) e lightbox da galeria. Os dois prendem o foco, fecham com Esc e devolvem o foco ao gatilho
- Empty / loading / error: o resumo vazio do orçamento mostra um texto guia; serviço sem foto usa um bloco tipográfico desenhado, não uma área vazia; serviço "sob consulta" mostra a nota no resumo
- Focus ring: box-shadow 0 0 0 2px bg, 0 0 0 4px accent

## Motion

- Library: GSAP + ScrollTrigger, rolagem suave com Lenis (desligada com reduced motion)
- Duration scale: instant 100ms, fast 160ms, normal 220ms, slow 320ms, sheet 500ms, and the hero intro at 1.6s total
- Easing: --ease-out cubic-bezier(0.23, 1, 0.32, 1); --ease-in-out cubic-bezier(0.77, 0, 0.175, 1); --ease-sheet cubic-bezier(0.32, 0.72, 0, 1); --ease-exit cubic-bezier(0.4, 0, 1, 1)
- What animates: transform e opacity, e clip-path só nas revelações de foto e no comparador
- Entradas variadas por tipo: títulos com as linhas subindo por máscara, fotos com cortina (clip-path), listas em cascata de 40ms, números com contagem e o filete de LED crescendo com scaleX. Não se usa o mesmo fade-up em todas as seções
- Reduced motion: sem Lenis, sem parallax, sem a luz de inspeção automática (a luz fica parada sobre o carro). As entradas viram fade de opacidade de 200ms
- Signature motion: a varredura de luz na abertura do hero (uma faixa clara atravessa o carro uma vez), e depois a lâmpada segue o ponteiro com amortecimento

## Iconography

- Set: Phosphor Icons, peso "light" | grid 24px (usado a 20px e 24px) | stroke 1.5 visual | cantos arredondados, combinando com o raio de 4px
- Ícones só acompanham texto ou têm aria-label; não há tile de ícone acima de título

## Imagery and illustration

- Mode: fotografia
- Rules: luz recortada no escuro, carro ou mão do detalhista como assunto, nunca pessoas posando. Todas as fotos recebem o mesmo ajuste (saturate 0.88, contrast 1.06) e um degradê de bg nas bordas onde há texto por cima
- Provisional: as fotos vêm do Unsplash (licença Unsplash) e os créditos estão no rodapé. Trocar pelas fotos reais do estúdio em `src/data/site.ts`
- Before/after: enquanto não houver fotos reais de antes e depois, o "antes" é um arquivo `*-antes-{800,1600}.webp` gerado a partir da foto final (sujeira desenhada por script em Python: poeira, barro, respingos, manchas; lente amarelada no farol), sinalizado na interface (`comparacoesSimuladas: true`). Para usar fotos reais, basta trocar os arquivos `-antes`
- Avoid: banco de imagem genérico, render de IA, ilustração vetorial de carro
- Texture: grão (feTurbulence) fixo em 5% sobre toda a página, para que o grafite não pareça chapado
- Text-over-image contrast: um scrim de bg com 75-90% de opacidade sob qualquer texto; o texto nunca fica sobre a área clara da foto

## Dark mode

- O site é dark nativo. Base bg L 0.155 (sem preto puro); fg off-white L 0.955; elevação por luminosidade (bg 0.155, surface 0.2, surface-2 0.245); bordas mais claras que a superfície
- A seção "papel" (clara) é uma inversão desenhada, não automática: ink sobre paper, com o roxo escurecido para oklch(0.47 0.2 291.6), 6.3:1

## Accessibility

- Contrast: fg/bg 17:1, muted/bg 8.5:1, accent-fg/accent 9:1, ink/paper 15:1 (AA ok)
- Focus: visível em tudo e não fica escondido pelo header fixo (scroll-padding-top 96px)
- Keyboard: comparador usa input range; galeria e menu com Esc; catálogo com botões expansíveis (aria-expanded)
- Targets: >= 44px nos controles principais, >= 32px nos chips
- Color independence: seleção usa marcador de check e texto, não só a borda colorida
- Reduced motion: respeitado (ver Motion)
- Skip link "Ir para o conteúdo"

## Tokens (source of truth)

Ver `src/styles/tokens.css`. Adapter: plain CSS custom properties.

## Cards and surfaces

- Superfície = surface + borda 1px border, raio 4px, padding mínimo 16px (24-32px nos maiores). Sem cartão dentro de cartão; o detalhe de um serviço expande na própria linha

## Slop audit

- Data: 2026-12-07 | Resultado: aprovado, depois de corrigir 5 problemas achados no render (desktop 1440x900 e mobile 390x844, Chromium headless)
- Corrigido no render:
  1. O `display: grid` dos painéis do catálogo sobrescrevia o atributo `hidden` (todos ficavam abertos). Correção: regra global `[hidden] { display: none !important }`
  2. A lente da luz de inspeção parecia um "buraco". O `contrast(<1)` da base clareava o preto, e o `<picture>` interno estava sem altura. Correção: base com brightness 0.42 sem redução de contraste, foto acesa com brightness 2.8, poça de luz dentro da lente e `picture { display: block; height: 100% }`
  3. O menu móvel ficava espremido em 72px, porque o backdrop-filter do header virava o bloco de contenção do `position: fixed`. Correção: o blur foi para `.header::before`
  4. O texto do card de garantia no celular ficava sobre a espuma clara. Correção: no mobile, scrim de baixo para cima
  5. Os gatilhos do ScrollTrigger ficavam desatualizados quando o catálogo mudava a altura da página. Correção: ResizeObserver no `<main>` com refresh debounced
- Tells verificados e aceitos de propósito: numeração 01-04 só em "como funciona" (sequência real); pill só em chips, status e no botão flutuante; o blur do header resolve leitura sobre foto; o brilho radial existe só dentro da lente da luz de inspeção (é a própria luz, não decoração de fundo)
- Gate de acessibilidade: foco visível com anel lilás, tablist com setas, comparador via input range, lightbox e menu com Esc e foco devolvido, alvos >= 40px, reduced motion respeitado, sem overflow horizontal, sem erros de console
- Assinatura presente: a luz de inspeção no hero

## Changelog

- 2026-12-07: Contato reorganizado. Título, status e "Chamar no WhatsApp" ficam numa faixa só no topo. Embaixo, horários + contatos (5fr) e mapa (7fr) têm a mesma altura (mín. 440px), sem vão e sem o mapa esticado. No celular, o mapa tem 280px. Seção caiu de ~1040px para ~900px no desktop. Zoom do mapa fixo em 16.
- 2026-12-07: Contato com o endereço completo (Rua Francisco Corrêa Viana, 318 · Boa Vista · CEP 13914-470), Instagram real e a nota do Google (4,6 · 22 avaliações) na legenda do mapa, com estrela no `--accent` e link para o Maps. JSON-LD ganha `streetAddress`, `postalCode` e `sameAs`; não usa `aggregateRating`, porque o Google ignora nota autodeclarada de LocalBusiness.
- 2026-12-07: fundos vazios (pedido do cliente). (1) `--section-y` cai de clamp(88px…160px) para clamp(64px…104px): as faixas pretas entre seções somavam até 350px. (2) Novo device "luz do box" (`Ambient`): foto escura do próprio estúdio atrás do topo de Pacotes, Orçamento e Contato, que se dissolve no grafite (máscara para baixo, lado do título escurecido, parallax leve que respeita reduced motion). Só nessas três seções, porque as outras já têm fotografia. (3) Pacotes: cartões com a mesma altura; cada um ganha "Tempo no box" e "para quem é", e nos laterais a foto absorve a sobra de altura em vez de abrir um vão.
- 2026-12-07: troca de cor para a identidade real do cliente: o roxo da logo do Instagram (@garagem_aldrighi) substitui o laranja/âmbar. Tokens novos: `--brand-violet`, `--brand-light`, `--accent-fill`, `--accent-fill-hover`. O selo GA virou roxo com o GA em off-white. Off-whites e papel deixam o tom bege (hue 85) e vão para um neutro levemente frio (hue 290). Contrastes conferidos (AA).
- 2026-12-07: entra o logo oficial (conceito B, monograma GA; o A foi descartado). O ícone foi vetorizado a partir do PNG do cliente, com o "GA" tirado da própria Archivo. Aparece no cabeçalho e no rodapé; o favicon mostra só o "GA"; há também PNGs 180/512. O acento passa para o laranja exato da marca, `oklch(0.803 0.146 64.6)` = #FFA94D. Novos tokens: `--brand-orange` e `--brand-graphite`. O laranja escuro da versão clara (#C8640F) fica restrito ao logo, porque não passa em contraste AA como texto pequeno no papel.
- 2026-12-07: Lavagem trocou o hatch (contorno à mão, com erros de borda) por um esportivo prata de perfil reto num box claro. A máscara do carro sai do GrabCut (OpenCV), guiado por um contorno aproximado; rodas medidas como círculos. Sujeira em camadas por região: verniz sem brilho, poeira fina, barro na soleira e atrás das rodas, névoa de respingos finos, escorridos, gotas secas no vidro, pó de freio no aro e o mesmo sujo espelhado no reflexo do piso. Fora do carro, a imagem é idêntica ao depois.
- 2026-12-07: regra para os "antes" simulados: só muda o que estaria sujo ou estragado; todo o resto do quadro fica pixel a pixel igual ao "depois", senão as linhas não continuam na divisória e parece desalinhado. Lavagem: sujeira presa à pintura (nada na sombra nem no chão), pneus e aros em elipses medidas na foto. Faróis: troca da foto noturna acesa por farol apagado de dia; dentro da lente, amarelado mais forte no topo, névoa leitosa, craquelado fino quase horizontal e verniz descascando.
- 2026-12-07: o "antes" da pintura (sedã preto) não convencia como sujo: em pintura preta e foto escura a sujeira some. A aba Pintura virou Lavagem, com um hatch branco de lado: barro subindo das soleiras, respingos atrás das rodas, escorridos sob os vidros, pó de freio nos aros. O interior ganhou manchas, marcas de copo e farelos. Enquadramento puxado para a roda dianteira, para o barro aparecer no lado "antes" também no celular.
- 2026-12-07: revisão pedida pelo cliente. (1) Tipografia: saem Saira condensada em caixa alta e IBM Plex Mono; entram Archivo expandida em caixa normal e números tabulares na Hanken; os títulos ficam numa cor só. (2) Antes e depois: o filtro CSS (sépia + camada de sujeira) deixava tudo marrom. Agora cada comparação usa um arquivo "-antes" gerado offline com o defeito específico (verniz leitoso e reflexo borrado; banco encardido; lente amarelada e embaçada), a demonstração é uma única passada curta e a troca de aba tem crossfade.
- 2026-12-07: auditoria visual e as 5 correções acima.
- 2026-12-07: criação. Sistema "Estúdio noturno" (Saira condensada + Hanken Grotesk + IBM Plex Mono; grafite + âmbar). Regras de negócio herdadas do protótipo anterior (porte x multiplicador, 8 serviços, 3 pacotes, horários, garantia de 3 meses, WhatsApp 19 97414-7787)
