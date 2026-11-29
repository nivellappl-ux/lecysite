# Brief de referência — estrutura e estilo (fonte: página inicial inglesa da referência)

> Uso: **apenas estrutura, ritmo, tipografia e comportamento**. Nenhum texto, logo, foto, ilustração,
> vídeo ou ícone da referência é reutilizado. Inspeção feita a 2026-11-29 no browser integrado
> (a captura headless foi bloqueada pela verificação anti-bot do site, e não foi contornada).
> O banner de cookies (só oferece "Accept") foi escondido via DOM para inspeção; nada foi aceite.

Screenshots: `docs/design-references/cfi/` — nome = `<largura>_<scroll>_<secção>-<estado>.jpg`.

## 1. Ordem das secções (1440 px, altura total ≈ 6 850 px)

| # | Secção | Topo (px) | Altura | Fundo | Padrão de layout |
|---|---|---|---|---|---|
| 0 | Header fixo | 0 | 107 | navy 80 % + blur | "pílula" flutuante com raio, inset do topo |
| 1 | Hero (slider de 2 slides) | 0 | 720 | navy `#111833` + gradientes desfocados | 2 col.: texto à esq. (H1, subtítulo, 3 métricas, 2 CTAs, nota) / pessoa recortada à dir. |
| 2 | "Porquê nós" | 720 | 558 | azul muito claro `#f1f6fa` | título + lead à esq., 4 cartões brancos em linha (ícone, título, texto) |
| 3 | Plataformas | 1278 | 878 | branco | título 2 linhas à esq. + parágrafo à dir.; painel com fundo gradiente claro: lista de 4 itens (esq.) + mockup tablet+telemóvel (dir.) |
| 4 | Produtos (bento) | 2156 | 868 | branco | título; grelha bento 3+3 de cartões escuros com gradiente; botão "ver todos" centrado |
| 5 | Métodos de pagamento | 3025 | 301 | branco | rótulo + fila de 4–5 logos em cartões cinza-claro |
| 6 | App (banda escura) | 3326 | 540 | gradiente navy→azul | mockup de telemóvel à esq., título + texto + rating/downloads + badges lojas + QR à dir. |
| 7 | Assistente IA | 3866 | 730 | branco, painel gradiente claro | painel arredondado: título/CTA à esq., "bolhas" de conversa flutuantes com avatar |
| 8 | Academia (banda escura) | 4596 | ~270 + | navy | texto + CTA à esq., mockup telemóvel à dir. |
| 9 | Licenças | — | — | branco | título centrado, 2 métricas grandes, carrossel horizontal de cartões |
| 10 | Patrocínios | 4916 | 618 | cinza-claro | rótulo + grelha de cartões com logos (5 + 2) |
| 11 | Footer | 5534 | 1 316 | navy `#1b264e` | colunas de links (≈8), bloco marca+morada, redes sociais, badges lojas, disclaimer longo, links legais |

## 2. Grelha / largura / gutters

- **Sistema totalmente fluido em `vw` a partir de `lg` (≥ 1024 px)** — não há max-width fixo.
  - `.container` = 96 vw de largura útil; **padding lateral 14 vw** (201.6 px @1440, 268.8 px @1920).
  - Conteúdo efetivo ≈ 68 vw (≈ 979 px @1440, ≈ 1 306 px @1920); o hero tem um recuo extra de ≈ 70 px à esquerda.
  - Tamanhos de letra e espaçamentos escalam com a largura (H1 = 3.333 vw: 48 px @1440, 64 px @1920).
- Mobile (< 1024): `container` com padding 16 px; tipografia fixa em px.
- Padding vertical de secção: `py-12` (48 px) mobile → `lg:py-7.5rem` (≈ 120 px a 1440, escala com vw).

## 3. Tipografia

- Família: **Plus Jakarta Sans** (Google Fonts, OFL — livre). Pesos carregados: 300, 400, 500, 600, 700. *Usável tal como está.*
- `letter-spacing: normal` em tudo, exceto rótulo pequeno "Official sponsor of" (0.9 px, uppercase-ish).

| Papel | 1440 | 1920 | 390 | Peso | Line-height |
|---|---|---|---|---|---|
| H1 hero | 48 px | 64 px | 30 px | 700 | 1.25 (60/48) — mobile 1.5 |
| H2 de secção (h4 no DOM) | 48 px | 64 px | 30 px | 700 | 1.25 — mobile 1.2 |
| Subtítulo hero | 18 px | 24 px | 18 px | 400 | 2.0 |
| Lead de secção | 18 px | 24 px | 16–18 px | 400 | 1.67 (30/18) |
| Texto de cartão | 12 px | 16 px | 16 px | 400 | 1.5 |
| Título de cartão | ~18 px | 24 px | 18 px | 700 | 1.33 |
| Nav desktop | 12 px | 16 px | — | 400 | 1 |
| Botão grande (hero) | 15 px | 20 px | 18 px | 600 | — |
| Botão pequeno | 12–13.5 px | 16–18 px | 16 px | 600 | — |
| Footer cabeçalho coluna | 12 px | 16 px | 16 px | 700 | 1.5 |
| Footer link | 10.5 px | 14 px | 14 px | 400 | 1.7 |

## 4. Paleta (hierarquia de contraste a manter)

| Papel | Valor ref. | Nota |
|---|---|---|
| Fundo mais escuro (hero, header) | `#111833` | quase-preto azulado |
| Fundo escuro 2 (footer) | `#1b264e` | um degrau acima |
| Superfície clara de secção | `#f1f6fa` | fundo "porquê nós" |
| Título sobre claro | `#111833` | |
| Texto corpo | `#46526a` | |
| Texto secundário | `#67748f` | |
| Acento 1 (glow) | `#19abe2` | gradientes desfocados |
| Acento 2 (glow) | `#1b3db8` | gradientes desfocados |
| Marca (logo/link ativo) | vermelho `#c12033` | **não usar** |
| Botão primário sobre escuro | branco, texto preto | |
| Botão primário sobre claro | `#111833`, texto branco | |

→ Para o Lecy Pay: o logo é **monocromático** (preto + branco/prata). Os tokens substituem navy por
grafite/preto neutro e os acentos de glow por tons prata/grafite claros, mantendo os mesmos 4 degraus
(escuro 1 → escuro 2 → superfície clara → branco) e os mesmos contrastes texto/fundo.

## 5. Raios, sombras, bordas

- Botões: raio **4.5 px** (≈ 0.3125 vw). Botão hero: padding 18 px, altura 56 px.
- Cartões de plataforma: raio **9 px**, padding 24/18 px, branco, borda 1 px clara; ativo = borda azul-clara + fundo levemente tingido.
- Cartões "porquê nós" / bento: raio ≈ 9–12 px. Painéis grandes (plataformas, IA): raio ≈ 24 px.
- Header pílula: raio ≈ 12 px, borda 1 px branca a ~10 %, `backdrop-filter: blur(20px) contrast(.5)`.
- Sombras: praticamente inexistentes; profundidade dada por gradientes e blur.

## 6. Breakpoints observados

- `< 1024`: header compacto (logo, idioma, hambúrguer), secções empilhadas, bento vira **carrossel horizontal com scroll-snap** (cartão ≈ 80 % da largura, o próximo espreita), cartões "porquê" empilhados a 100 %, footer com colunas em **acordeão** (2 colunas de cabeçalhos).
- `≥ 1024`: escala fluida em vw, nav completa, mega-menus.
- Sem cap acima de 1920 (continua a escalar).

## 7. Interações (gatilho → resultado)

| Elemento | Gatilho | Resultado |
|---|---|---|
| Header | scroll | permanece fixo; transição 0.3 s `cubic-bezier(.4,0,.2,1)` |
| Item de nav com submenu | hover (desktop) | mega-menu escuro desfocado desce sob a pílula, 3–4 colunas de links com rótulos pequenos |
| Hambúrguer | clique (mobile) | pílula expande para painel de altura total: lista em acordeão com chevrons, separadores 1 px, rodapé fixo com seletor + "Entrar" (outline) e "Começar" (sólido branco + seta); ícone vira ✕ |
| Hero | tempo (~6–8 s) | slider de 2 slides (troca H1/subtítulo/pessoa); métricas e CTAs repetem-se |
| Lista de plataformas | hover / clique | item ativo ganha borda/fundo; mockup à direita troca de imagem |
| Bento de produtos | hover (desktop) | cartão em hover expande (flex-grow) e revela texto completo + botão; vizinhos encolhem e truncam |
| Bento de produtos | swipe (mobile) | carrossel horizontal com snap |
| Licenças | auto/arrasto | carrossel horizontal contínuo de cartões |
| Revelações | scroll (biblioteca AOS) | `fade-right` (0 / 200 ms), `fade-in` (400), `fade-up` (300), `flip-up` (600), `zoom-in`; transições 0.7 s com 0.5 s de atraso nos gradientes |
| Botões | hover | ligeira mudança de fundo; seta → desloca |
| Footer (mobile) | clique | acordeão por coluna |
| Widget de chat | fixo canto inferior direito | **não replicar** (serviço de terceiros) |

Sem smooth-scroll global (sem Lenis).

## 8. Ativos

Nenhum ativo da referência é usado. O zip fornecido continha apenas ficheiros guardados da referência
(ver `docs/research/lecypay/content-map.md`, secção "Inventário do zip") e foi descartado por decisão do cliente.
