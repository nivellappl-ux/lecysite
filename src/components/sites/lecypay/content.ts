/**
 * Lecy Pay — todos os textos do site.
 * Edite aqui; os componentes apenas apresentam estes dados.
 * Procure "[PREENCHER]" para encontrar os dados que ainda faltam.
 */

export type IconName =
  | "wallet"
  | "receive"
  | "pay"
  | "transfer"
  | "store"
  | "history"
  | "school"
  | "building"
  | "gym"
  | "clinic"
  | "boxes"
  | "repeat"
  | "truck"
  | "briefcase"
  | "shield"
  | "bank"
  | "lock"
  | "badge"
  | "gift"
  | "award"
  | "package"
  | "smartphone"
  | "bell"
  | "qr"
  | "receipt"
  | "network"
  | "fingerprint"
  | "file";

export type Link = { label: string; href: string };

/** Marca um valor que ainda precisa de ser preenchido pelo cliente. */
export const PREENCHER = "[PREENCHER]";
/** Links ainda desconhecidos apontam para "#" e ficam assinalados com este comentário. */
const LINK_PREENCHER = "#";

export const seo = {
  title: "Lecy Pay — Carteira digital e pagamentos em Angola",
  description:
    "Receba, pague e transfira em Kz com a carteira digital Lecy Pay. Soluções para particulares, comerciantes e empresas em Angola, com o BCI como banco parceiro.",
  keywords: [
    "Lecy Pay",
    "carteira digital Angola",
    "pagamentos Angola",
    "gateway de pagamentos",
    "Kz",
    "AOA",
    "pagamentos para empresas",
  ],
};

export const brand = {
  name: "Lecy Pay",
  logoAlt: "Lecy Pay",
  iconAlt: "Ícone da app Lecy Pay",
};

export const ctas = {
  createAccount: { label: "Criar conta", href: LINK_PREENCHER }, // [PREENCHER] URL de registo
  login: { label: "Entrar", href: LINK_PREENCHER }, // [PREENCHER] URL de acesso
  downloadApp: { label: "Baixar a app", href: "/#app" },
  sales: { label: "Falar com a equipa comercial", href: "https://wa.me/244928312384" },
};

/* ------------------------------------------------------------------ */
/* Navegação                                                           */
/* ------------------------------------------------------------------ */

export type MegaColumn = { title: string; links: Link[] };
export type NavItem = { label: string; href: string; mega?: MegaColumn[] };

export const nav: NavItem[] = [
  { label: "Sobre", href: "/#sobre" },
  {
    label: "Soluções",
    href: "/#solucoes",
    mega: [
      {
        title: "Pessoal ou Comerciante",
        links: [
          { label: "Receber", href: "/#solucoes" },
          { label: "Pagar", href: "/#solucoes" },
          { label: "Transferir", href: "/#solucoes" },
          { label: "Carteira", href: "/#solucoes" },
        ],
      },
      {
        title: "Lecy Pay Empresas",
        links: [
          { label: "Escolas", href: "/#solucoes" },
          { label: "Condomínios", href: "/#solucoes" },
          { label: "Ginásios", href: "/#solucoes" },
          { label: "Clínicas", href: "/#solucoes" },
        ],
      },
      {
        title: " ",
        links: [
          { label: "Distribuidores", href: "/#solucoes" },
          { label: "Serviços recorrentes", href: "/#solucoes" },
          { label: "Logística", href: "/#solucoes" },
          { label: "PMEs", href: "/#solucoes" },
        ],
      },
    ],
  },
  { label: "Empresas", href: "/#empresas" },
  { label: "App", href: "/#app" },
  { label: "Impulso", href: "/#impulso" },
  { label: "Segurança", href: "/#seguranca" },
  { label: "Contactos", href: "/#contactos" },
];

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export type HeroSlide = {
  title: string;
  subtitle: string;
  mockup: MockupVariant;
};

export const hero = {
  slides: [
    {
      title: "A sua carteira digital para pagar e receber em Angola",
      subtitle: "Receba, pague e transfira em Kz, tudo numa só app.",
      mockup: "pessoal",
    },
    {
      title: "Pagamentos para o seu negócio, do balcão à fatura",
      subtitle: "Cobre clientes e receba pagamentos recorrentes com segurança.",
      mockup: "comerciante",
    },
  ] satisfies HeroSlide[],
  highlights: [
    { value: "Kz", label: "moeda nativa (AOA)" },
    { value: "3 áreas", label: "pessoal, comerciante e empresas" },
    { value: "BCI", label: "banco parceiro" },
  ],
  footnote: "Condições e limites de utilização: [PREENCHER].",
  intervalMs: 7000,
};

/* ------------------------------------------------------------------ */
/* Porquê o Lecy Pay                                                    */
/* ------------------------------------------------------------------ */

export const why = {
  title: "Porquê o Lecy Pay?",
  lead: "Uma forma simples e segura de movimentar dinheiro em Angola.",
  cards: [
    {
      icon: "wallet",
      title: "Tudo numa carteira",
      text: "Receba, pague e transfira a partir da mesma app, sem complicações.",
    },
    {
      icon: "receipt",
      title: "Pagamentos em Kz",
      text: "Feito para o dia a dia em Angola, com valores sempre em kwanzas.",
    },
    {
      icon: "briefcase",
      title: "Para pessoas e negócios",
      text: "Conta pessoal, de comerciante ou de empresa, conforme a sua necessidade.",
    },
    {
      icon: "bank",
      title: "Banco parceiro BCI",
      text: "Uma parceria bancária que dá suporte às operações da carteira.",
    },
  ] satisfies { icon: IconName; title: string; text: string }[],
};

/* ------------------------------------------------------------------ */
/* Planos / Áreas                                                      */
/* ------------------------------------------------------------------ */

export type MockupVariant = "pessoal" | "comerciante" | "empresas";

export const plans = {
  title: ["Uma conta,", "três formas de usar."],
  lead: "Seja para uso pessoal, para o seu negócio ou para a sua empresa, o Lecy Pay adapta-se à forma como movimenta dinheiro. Escolha a área certa e comece em minutos.",
  items: [
    {
      id: "pessoal",
      icon: "wallet",
      title: "Pessoal",
      text: "Receba, pague e transfira no dia a dia",
    },
    {
      id: "comerciante",
      icon: "store",
      title: "Comerciante",
      text: "Cobre clientes e acompanhe recebimentos",
    },
    {
      id: "empresas",
      icon: "briefcase",
      title: "Empresas",
      text: "Cobranças recorrentes e gestão de pagamentos",
    },
  ] satisfies { id: MockupVariant; icon: IconName; title: string; text: string }[],
};

/* ------------------------------------------------------------------ */
/* Soluções                                                            */
/* ------------------------------------------------------------------ */

export type SolutionCard = { icon: IconName; title: string; text: string; cta?: string };

export const solutions = {
  title: "Soluções para pagar e receber",
  tabs: [
    {
      id: "pessoal",
      label: "Pessoal ou Comerciante",
      cards: [
        { icon: "receive", title: "Receber", text: "Receba dinheiro de familiares, amigos e clientes diretamente na sua carteira.", cta: "Saber mais" },
        { icon: "pay", title: "Pagar", text: "Pague compras e serviços de forma rápida, a partir do telemóvel.", cta: "Saber mais" },
        { icon: "transfer", title: "Transferir", text: "Envie dinheiro para outras carteiras Lecy Pay em poucos passos.", cta: "Saber mais" },
        { icon: "wallet", title: "Carteira", text: "Acompanhe o saldo e todos os movimentos em kwanzas, num só lugar.", cta: "Saber mais" },
        { icon: "store", title: "Cobranças", text: "Para comerciantes: peça pagamentos aos clientes e confirme na hora.", cta: "Saber mais" },
        { icon: "history", title: "Comprovativos", text: "Histórico organizado e comprovativos de cada operação.", cta: "Saber mais" },
      ],
    },
    {
      id: "empresas",
      label: "Lecy Pay Empresas",
      cards: [
        { icon: "school", title: "Escolas", text: "Propinas e matrículas cobradas e reconciliadas sem filas.", cta: "Saber mais" },
        { icon: "building", title: "Condomínios", text: "Quotas mensais cobradas aos condóminos com controlo de pagamentos.", cta: "Saber mais" },
        { icon: "gym", title: "Ginásios", text: "Mensalidades de membros cobradas de forma simples.", cta: "Saber mais" },
        { icon: "clinic", title: "Clínicas", text: "Consultas e serviços pagos antes ou depois do atendimento.", cta: "Saber mais" },
        { icon: "boxes", title: "Distribuidores", text: "Receba de revendedores e pontos de venda com rastreabilidade.", cta: "Saber mais" },
        { icon: "repeat", title: "Serviços recorrentes", text: "Assinaturas e planos mensais com cobranças periódicas.", cta: "Saber mais" },
        { icon: "truck", title: "Logística", text: "Pagamentos na entrega e liquidação com estafetas e parceiros.", cta: "Saber mais" },
        { icon: "briefcase", title: "PMEs", text: "Cobranças, recebimentos e pagamentos para pequenas e médias empresas.", cta: "Saber mais" },
      ],
    },
  ] satisfies { id: string; label: string; cards: SolutionCard[] }[],
  more: { label: "Ver todas as soluções", href: "/#empresas" },
};

/* ------------------------------------------------------------------ */
/* Chamada final (antes do footer)                                     */
/* ------------------------------------------------------------------ */

export const finalCta = {
  title: "Comece a pagar e receber com o Lecy Pay",
  lead: "Crie a sua conta e tenha a carteira, as cobranças e os pagamentos em Kz no mesmo lugar.",
  primary: ctas.createAccount,
  secondary: ctas.downloadApp,
};

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

export const app = {
  title: "App Lecy Pay",
  lead: "Leve a sua carteira para todo o lado. Consulte o saldo, pague, receba e transfira em Kz a partir do telemóvel.",
  features: [
    { icon: "bell", label: "Saldo e notificações em tempo real" },
    { icon: "qr", label: "Pagamentos rápidos [PREENCHER: QR/referência]" },
    { icon: "transfer", label: "Transferências entre carteiras" },
    { icon: "receipt", label: "Comprovativos de cada operação" },
  ] satisfies { icon: IconName; label: string }[],
  stores: [
    { label: "App Store", caption: "Disponível na", href: LINK_PREENCHER }, // [PREENCHER]
    { label: "Google Play", caption: "Disponível no", href: LINK_PREENCHER }, // [PREENCHER]
  ],
  qrNote: "QR de download: [PREENCHER]",
};

/* ------------------------------------------------------------------ */
/* Impulso                                                             */
/* ------------------------------------------------------------------ */

export const impulso = {
  title: "Impulso",
  badge: "Metas",
  lead: "Atinja metas de utilização e desbloqueie prémios. Quanto mais usa o Lecy Pay, mais perto fica da próxima recompensa.",
  cta: { label: "Participar no Impulso", href: "/#contactos" },
  goals: [
    { icon: "gift", title: "Bónus em saldo", goal: "Meta: [PREENCHER]", progress: 72 },
    { icon: "award", title: "Selo de confiança", goal: "Meta: [PREENCHER]", progress: 45 },
    { icon: "package", title: "Kit físico Lecy Pay", goal: "Meta: [PREENCHER]", progress: 88 },
  ] satisfies { icon: IconName; title: string; goal: string; progress: number }[],
  note: "Regras, prazos e valores das metas: [PREENCHER]. Progresso apresentado a título ilustrativo.",
};

/* ------------------------------------------------------------------ */
/* Lecy Pay Empresas (banda)                                           */
/* ------------------------------------------------------------------ */

export const business = {
  title: "Lecy Pay Empresas: cobre, receba e acompanhe",
  lead: "Para escolas, condomínios, ginásios, clínicas, distribuidores, serviços recorrentes, logística e PMEs. Fale connosco para configurar a conta da sua empresa.",
  cta: ctas.sales,
};

/* ------------------------------------------------------------------ */
/* Confiança e segurança                                               */
/* ------------------------------------------------------------------ */

export const trust = {
  title: "Confiança e segurança",
  lead: "Parceiros institucionais de referência e cuidado com os seus dados em cada operação.",
  partnersLabel: "Parceiros institucionais",
  /** Só o logótipo é mostrado; o nome fica no texto alternativo. `logo: null` = ficheiro em falta. */
  partners: [
    { name: "BCI", logo: "/sites/lecypay/partners/bci-logo.webp", width: 900, height: 344 },
    { name: "Legacy International", logo: "/sites/lecypay/partners/legacy-international-logo.webp", width: 900, height: 303 },
    { name: "Multicaixa (EMIS)", logo: "/sites/lecypay/partners/multicaixa-logo.webp", width: 900, height: 830 },
    { name: "Multicaixa Express (EMIS)", logo: "/sites/lecypay/partners/multicaixa-express-logo.webp", width: 900, height: 696 },
    { name: "AppyPay", logo: "/sites/lecypay/partners/appypay-logo.webp", width: 640, height: 292 },
  ] satisfies { name: string; logo: string | null; width: number; height: number }[],
  cards: [
    { icon: "lock", title: "Proteção de dados", text: "Os seus dados pessoais e de pagamento são tratados com confidencialidade. Detalhes técnicos: [PREENCHER]." },
    { icon: "fingerprint", title: "Acesso protegido", text: "Acesso à conta protegido. Métodos de autenticação disponíveis: [PREENCHER]." },
    { icon: "file", title: "Licenciamento e registo", text: "Entidade licenciadora e número de registo: [PREENCHER]." },
  ] satisfies { icon: IconName; title: string; text: string }[],
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footer = {
  columns: [
    {
      title: "Lecy Pay",
      links: [
        { label: "Sobre", href: "/#sobre" },
        { label: "Soluções", href: "/#solucoes" },
        { label: "Empresas", href: "/#empresas" },
        { label: "App", href: "/#app" },
      ],
    },
    {
      title: "Soluções",
      links: [
        { label: "Pessoal", href: "/#solucoes" },
        { label: "Comerciante", href: "/#solucoes" },
        { label: "Lecy Pay Empresas", href: "/#empresas" },
        { label: "Impulso", href: "/#impulso" },
      ],
    },
    {
      title: "Ajuda",
      links: [
        { label: "Contactos", href: "/#contactos" },
        { label: "Segurança", href: "/#seguranca" },
        { label: "Termos", href: "/termos" },
        { label: "Privacidade", href: "/privacidade" },
      ],
    },
  ],
  company: {
    tagline: "Lecy Pay é a carteira digital e gateway de pagamentos para Angola.",
    legalName: "LEGACY J.G INTERNATIONAL - COMÉRCIO E PRESTAÇÃO DE SERVIÇOS",
    address: "Talatona, Bellas Business Park, Edifício Apt 103, Luanda, Angola",
    nif: "NIF 500274348",
  },
  contacts: [
    { kind: "email", label: "E-mail", value: "info@internacionallegacy.com", href: "mailto:info@internacionallegacy.com" },
    { kind: "email", label: "Apoio ao cliente", value: "clientes@lecypay.site", href: "mailto:clientes@lecypay.site" },
    { kind: "phone", label: "Telefone", value: "+244 928 312 384", href: "tel:+244928312384" },
    { kind: "whatsapp", label: "WhatsApp", value: "+244 928 312 384", href: "https://wa.me/244928312384" },
  ] satisfies { kind: "email" | "phone" | "whatsapp"; label: string; value: string; href: string }[],
  socials: [
    { label: "Facebook", href: LINK_PREENCHER }, // [PREENCHER]
    { label: "Instagram", href: LINK_PREENCHER }, // [PREENCHER]
    { label: "LinkedIn", href: LINK_PREENCHER }, // [PREENCHER]
  ],
  legal: [
    { label: "Termos", href: "/termos" },
    { label: "Privacidade", href: "/privacidade" },
  ],
  copyright: `© ${new Date().getFullYear()} Lecy Pay. Todos os direitos reservados.`,
};

export const legalPages = {
  termos: {
    title: "Termos e condições",
    body: "Texto dos termos e condições de utilização do Lecy Pay: [PREENCHER].",
  },
  privacidade: {
    title: "Política de privacidade",
    body: "Texto da política de privacidade e tratamento de dados do Lecy Pay: [PREENCHER].",
  },
};

/* ------------------------------------------------------------------ */
/* Mockups (dados ilustrativos mostrados dentro do ecrã da app)        */
/* ------------------------------------------------------------------ */

export type MockupScreen = {
  title: string;
  tabs: [string, string, string];
  activeTab: 0 | 1 | 2;
  hero: { label: string; amount: string; caption: string };
  tiles: [MockupTile, MockupTile];
  flow: { label: string; value: string; caption: string };
  primary: string;
  /** semente do gráfico de pontos (muda o desenho entre ecrãs) */
  seed: number;
  alt: string;
};
export type MockupTile = { label: string; amount: string; caption: string; icon: IconName };

export const mockups: Record<MockupVariant, MockupScreen> = {
  pessoal: {
    title: "Carteira",
    tabs: ["Dia", "Semana", "Mês"],
    activeTab: 2,
    hero: { label: "Saldo disponível", amount: "125 400 Kz", caption: "38 movimentos este mês" },
    tiles: [
      { label: "Recebido", amount: "215 000 Kz", caption: "este mês", icon: "receive" },
      { label: "Pago", amount: "89 600 Kz", caption: "este mês", icon: "pay" },
    ],
    flow: { label: "Fluxo do mês", value: "+125 400 Kz", caption: "líquido" },
    primary: "Pagar",
    seed: 7,
    alt: "Ecrã ilustrativo da app Lecy Pay com saldo em kwanzas, recebimentos, pagamentos e fluxo do mês",
  },
  comerciante: {
    title: "Cobranças",
    tabs: ["Hoje", "Semana", "Mês"],
    activeTab: 0,
    hero: { label: "Recebido hoje", amount: "342 900 Kz", caption: "27 cobranças pagas" },
    tiles: [
      { label: "Pagas", amount: "27", caption: "cobranças", icon: "badge" },
      { label: "Pendentes", amount: "4", caption: "cobranças", icon: "history" },
    ],
    flow: { label: "Ritmo de vendas", value: "+342 900 Kz", caption: "hoje" },
    primary: "Cobrar",
    seed: 19,
    alt: "Ecrã ilustrativo da app Lecy Pay para comerciantes com cobranças pagas e pendentes",
  },
  empresas: {
    title: "Painel",
    tabs: ["Mês", "Trimestre", "Ano"],
    activeTab: 0,
    hero: { label: "Cobranças do mês", amount: "4 870 000 Kz", caption: "92% das mensalidades pagas" },
    tiles: [
      { label: "Clientes", amount: "212", caption: "ativos", icon: "building" },
      { label: "Em atraso", amount: "17", caption: "mensalidades", icon: "repeat" },
    ],
    flow: { label: "Recebimentos", value: "+4 870 000 Kz", caption: "no mês" },
    primary: "Nova cobrança",
    seed: 31,
    alt: "Ecrã ilustrativo do painel Lecy Pay Empresas com cobranças recorrentes e clientes",
  },
};

/* ------------------------------------------------------------------ */
/* Componentes trazidos do projeto legacy-payment (adaptados a Lecy Pay) */
/* ------------------------------------------------------------------ */

/** Checkout interativo do hero (tudo simulado, sem backend). */
export const checkoutDemo = {
  merchant: "loja.ao",
  amountLabel: "Total a pagar",
  amount: "24.500 Kz",
  heading: "Escolha como pagar",
  methods: [
    { name: "Multicaixa Express", detail: "Pagamento instantâneo", tone: "orange" },
    { name: "Referência de pagamento", detail: "ATM ou homebanking", tone: "blue" },
    { name: "Cartão Visa/Mastercard", detail: "Crédito ou débito", tone: "ink" },
    { name: "Unitel Money", detail: "Carteira móvel", tone: "red" },
    { name: "Transferência bancária", detail: "Todos os bancos", tone: "green" },
  ],
  reference: { entity: "Entidade", entityValue: "01234", reference: "Referência", referenceValue: "987 654 321", amount: "Montante" },
  hint: "Experimente: escolha um método",
  phoneLabel: "Número de telemóvel",
  phonePlaceholder: "9XX XXX XXX",
  phoneDemoValue: "923 456 789",
  referenceTitle: "Pague com esta referência",
  pay: "Pagar",
  paid: "Já paguei",
  secure: "Seguro",
  processing: "A confirmar no seu telemóvel…",
  successTitle: "Pagamento confirmado",
  successText: "O comerciante recebeu a notificação.",
  again: "Repetir demonstração",
  back: "Voltar",
  toast: "Novo pagamento",
  now: "agora",
};

/** Secção "dor": narrativa presa ao scroll (problema → solução). */
export const pain = {
  title: "Receber pagamentos deveria trabalhar para o seu negócio. Não contra ele.",
  solution: "resolve os quatro.",
  cards: [
    { icon: "ban", title: "Recusado pelos bancos tradicionais", text: "O seu negócio é digital e ninguém lhe explica porquê." },
    { icon: "cardOff", title: "Os clientes não conseguem pagar", text: "Cartões falham, sem Multicaixa Express, carrinhos abandonados." },
    { icon: "shieldAlert", title: "Perde receita com fraude", text: "Estornos e pagamentos falsos sem ninguém para o apoiar." },
    { icon: "hourglass", title: "Espera dias pelo seu dinheiro", text: "Liquidações lentas travam o fluxo de caixa." },
  ] satisfies { icon: "ban" | "cardOff" | "shieldAlert" | "hourglass"; title: string; text: string }[],
};

/** Calculadora de taxas no estilo da app Lecy Pay. */
export const calculator = {
  eyebrow: "Calculadora",
  title: "Quanto fica para si?",
  subtitle: "Mova o cursor e veja, ao kwanza, quanto recebe com o Lecy Pay.",
  volumeLabel: "Vendas por mês",
  volumeMin: 100_000,
  volumeMax: 50_000_000,
  volumeDefault: 2_500_000,
  ticketLabel: "Valor médio por venda",
  ticketOptions: [2_500, 10_000, 50_000],
  methodLabel: "Método",
  methods: ["Multicaixa Express", "Referência"],
  periodLabel: "Período",
  periods: ["Mês", "Ano"],
  // Taxas do produto (docs da app: 0,99 % por pagamento; levantamento 0,5 %, mínimo 300 Kz)
  feeRate: 0.0099,
  withdrawRate: 0.005,
  withdrawMin: 300,
  // Comparação: estimativa de um gateway tradicional. Ajuste se tiver o valor real.
  compareRate: 0.025,
  compareLabel: "Gateway tradicional (estimativa 2,5%)",
  brandLabel: "Lecy Pay",
  youReceive: "Recebe na conta",
  fees: "Taxas Lecy Pay",
  withdraw: "Levantamento",
  confirmation: "Confirmação",
  confirmationValues: ["Instantânea", "Até 1 minuto"],
  saving: "Poupa face a um gateway tradicional",
  transactions: "pagamentos",
  settlement: "Liquidação",
  settlementValue: "D+1 útil",
  disclaimer: "Simulação indicativa. Taxas finais confirmadas na abertura de conta.",
  cta: "Abrir conta com estas taxas",
};

/** Mini dashboard (banda Lecy Pay Empresas). Dados ilustrativos. */
export const miniDashboard = {
  title: "Hoje",
  total: "Kz 1 284 500",
  change: "+18,4%",
  series: [12, 18, 15, 22, 19, 28, 26, 34, 31, 40, 37, 46],
  rows: [
    { name: "Kianda Store", method: "Multicaixa Express", amount: "+12 500 Kz" },
    { name: "Ngola Tickets", method: "Referência", amount: "+48 000 Kz" },
    { name: "Luanda Eats", method: "Multicaixa Express", amount: "+7 250 Kz" },
    { name: "Kuia Academia", method: "Referência", amount: "+95 000 Kz" },
  ],
};

/** Toasts, copiar e página 404. */
export const ui = {
  copied: "Copiado",
  copy: "Copiar",
};

export const notFound = {
  code: "404",
  referenceLabel: "Referência",
  title: "Esta referência não existe",
  text: "A página que procura foi movida ou nunca existiu. Volte ao início e continue a receber pagamentos sem complicações.",
  cta: "Voltar ao início",
};
