# Mapa de conteúdo — referência → Lecy Pay

Idioma: pt-AO. Moeda: Kz (AOA). Página única `/` com âncoras (`#sobre`, `#solucoes`, `#empresas`,
`#app`, `#impulso`, `#seguranca`, `#contactos`) + rotas `/termos` e `/privacidade` (texto [PREENCHER]).

## Inventário do zip (descartado por decisão do cliente)

| Ficheiro | O que é | Decisão |
|---|---|---|
| `phone.f716f306.png` (828×1351) | ecrã de app de trading "MULB Trade" com cotações | não usado |
| `mt4.png` (1246×1137) | tablet com MetaTrader 4 (gráfico EURUSD) | não usado |
| `mt4 (1).png` (621×1102) | telemóvel com MetaTrader 4 | não usado |
| `image.svg` = `image (1).svg` (1920×752) | fundo do hero, navy + elipses desfocadas nas cores da referência | não usado |
| `left.72ca6e53.svg`, `right.46c18482.svg` | elipses desfocadas (glow) do hero | não usado |
| `bg_1/3/4/5.svg` | glows desfocados dos cartões bento | não usado |
| `forex/shares/metals/energies/indices.svg` | ícones dos cartões de mercados | não usado |
| `image (2).svg` = `image (3).svg` (188×212) | hexágono decorativo com glow | não usado |
| `default.svg` | badge "Get it on Google Play" | não usado |
| `default (1).svg` | badge "Download on the App Store" | não usado |

Ativos Lecy Pay efetivamente usados:

| Ficheiro | Uso |
|---|---|
| `public/sites/lecypay/brand/lecypay-wordmark.webp` (2000×1500, branco s/ fundo transparente) | header e footer (fundo escuro); versão escura gerada via CSS para fundos claros |
| `public/sites/lecypay/brand/lecypay-icon.webp` (2000×2000, ícone app) | favicon, apple-icon, imagem Open Graph, ícone dentro dos mockups |
| Mockups da app | **construídos em código** (componente `PhoneMockup`: saldo em Kz, ações Receber/Pagar/Transferir, movimentos) — substituíveis por screenshots reais |
| Ícones | `lucide-react` (livre, já no template) |
| Fonte | Plus Jakarta Sans via `next/font/google` (OFL, a mesma da referência) |

## Mapa de secções

| # | Secção referência | Secção Lecy Pay | Conteúdo | Asset |
|---|---|---|---|---|
| 0 | Header pílula fixa + mega-menu + menu mobile em acordeão | **Header** | Links: Sobre, Soluções (mega-menu: Pessoal ou Comerciante · Lecy Pay Empresas), Empresas, App, Contactos. CTAs: "Entrar" (outline) e "Criar conta" (sólido). | wordmark |
| 1 | Hero slider (2 slides), 3 métricas, 2 CTAs, pessoa recortada | **Hero** | Slide 1: "A sua carteira digital e gateway de pagamentos em Angola" — receber, pagar e transferir em Kz numa só app. Slide 2: "Pagamentos para o seu negócio, do balcão à fatura recorrente". 3 destaques factuais (sem números inventados): **Kz (AOA)** · moeda nativa / **3 áreas** · pessoal, comerciante e empresas / **BCI** · banco parceiro. CTAs "Criar conta" e "Baixar a app". | mockup principal da app (código) + glows em grafite |
| 2 | "Porquê nós" — 4 cartões | **Porquê o Lecy Pay** (`#sobre`) | 4 cartões: Tudo numa carteira · Pagamentos em Kz no dia a dia · Para pessoas e negócios · Banco parceiro BCI. | ícones lucide |
| 3 | Plataformas — lista de 4 + mockup que troca no hover | **Planos / Áreas** | Lista: Pessoal · Comerciante · Empresas (cada um com 1 linha). Hover/clique troca o mockup à direita (ecrã pessoal, ecrã de cobranças, painel empresa). | 3 variações do mockup (código) |
| 4 | Bento 3+3 de produtos com expansão no hover | **Soluções** (`#solucoes`) — tabs "Pessoal ou Comerciante" / "Lecy Pay Empresas" | Tab 1 (bento 3+3): Receber · Pagar · Transferir · Carteira · Cobranças de comerciante · Histórico e comprovativos. Tab 2 (bento 4+4): Escolas · Condomínios · Ginásios · Clínicas · Distribuidores · Serviços recorrentes · Logística · PMEs. CTA "Ver todas as soluções". | ícones lucide |
| 5 | Métodos de pagamento (fila de logos) | **removido** — AppyPay retirada a pedido do cliente; substituído por uma chamada final antes do footer | — | — |
| 6 | Banda escura da app (mockup, rating, downloads, badges, QR) | **App Lecy Pay** (`#app`) | Título + texto + 4 funcionalidades (saldo em tempo real, pagamentos por QR/referência [CONFIRMAR], transferências, comprovativos). Rating/downloads removidos (não há dados). Botões de loja próprios (sem logos Apple/Google) com links [PREENCHER]. QR → [PREENCHER]. | mockup (código) |
| 7 | Painel IA com "bolhas" flutuantes | **Impulso** (`#impulso`) | Painel com cartões flutuantes de metas, cada um com barra de progresso animada e prémio: bónus em saldo · selo de confiança · kit físico. Regras/valores das metas → [PREENCHER]. CTA "Participar no Impulso". | — |
| 8 | Banda escura da academia | **Lecy Pay Empresas** (`#empresas`) | "Cobre, receba e reconcilie pagamentos da sua empresa" + CTA "Falar com a equipa comercial". | mockup painel (código) |
| 9 | Licenças: título, 2 métricas, carrossel de cartões | **Confiança e segurança** (`#seguranca`) | Carrossel: Banco parceiro BCI · Proteção de dados · Verificação de conta · Licenciamento/registo [PREENCHER]. Métricas grandes → removidas (não inventar). | ícones lucide |
| 10 | Patrocínios (grelha de logos) | **removido** — não há equivalente real (não inventar parcerias) | — | — |
| 11 | Footer navy com colunas, morada, redes, disclaimer | **Footer** (`#contactos`) | Lecy Pay / LEGACY J.G INTERNATIONAL - COMÉRCIO E PRESTAÇÃO DE SERVIÇOS · Talatona, Bellas Business Park, Edifício Apt 103, Luanda, Angola · NIF 500274348. Links: Sobre, Soluções, Empresas, App, Contactos, Termos, Privacidade. E-mail, telefone, redes → [PREENCHER]. Sem disclaimer de risco. | wordmark |
| — | Widget de chat de terceiros | removido | — | — |

## Interações a reproduzir

Header fixo com blur · mega-menu no hover · menu mobile em acordeão · slider do hero por tempo
(com pausa no hover e respeito por `prefers-reduced-motion`) · lista de Planos com troca de mockup ·
tabs + bento com expansão no hover (desktop) e carrossel com snap (mobile) · barras de progresso
animadas ao entrar no ecrã · carrossel de confiança · acordeão no footer mobile · revelações
`fade-up/fade-right` em CSS + IntersectionObserver (sem biblioteca).

## [PREENCHER] previstos

E-mail · telefone · redes sociais · links App Store / Google Play · QR de download · link "Entrar"
e "Criar conta" (URL da app web, se existir) · regras e valores do Impulso · licença/registo BNA ·
texto de Termos e de Privacidade · logo oficial do BCI (se autorizados) · confirmar se a app
suporta QR/referência Multicaixa.
- 2026-11-29: AppyPay retirada de todo o site por indicação do cliente.
