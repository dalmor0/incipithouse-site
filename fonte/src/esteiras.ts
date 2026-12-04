// As esteiras que o site vende (03/12, "app grátis, vende esteira"). Nome, frase, pra quem e o que recebe vêm do
// catálogo do Incipit Code (modelos de esteira do app). Os passos são os do modelo,
// com o nome que o comprador entende. Preço em centavos; tem que bater com o catálogo do servidor de licença.
// link: o endereço de compra (Kiwify) de cada esteira. null = ainda não existe e o botão abre o e-mail com a
// mensagem pronta. O link real entra quando a loja abrir.

export interface Passo { nome: string; texto: string }
export interface Esteira {
  id: 'edicao' | 'vsl' | 'estudo' | 'site' | 'identidade' | 'contrato' | 'roteiro';
  slug: string; // endereço: /esteiras/<slug>
  nome: string;
  curto: string; // nome do cartão e do menu, quando o nome inteiro não cabe
  frase: string;
  linha: string; // a linha do cartão em /planos, de 4 a 6 palavras
  paraQuem: string;
  recebe: string[];
  precisa: string[]; // o que a pessoa precisa ter, além do Incipit Code grátis
  passos: Passo[];
  preco: number; // centavos; 0 = grátis
  lancamento?: number; // preço pros primeiros 100, sem data
  link: string | null;
  uso: 'leve' | 'pesado'; // quanto do Claude a esteira gasta: decide o aviso de assinatura
  icone: string; // desenho em src/components/IconeEsteira.astro
  aviso?: string; // limite honesto do que a esteira faz
}

// 04/12: o Gustavo achou "muita info, muito subtexto". Cada texto daqui foi cortado pela metade ou mais; quem
// acrescentar, mantém curto (um item de "recebe" cabe numa linha, o texto do passo em até 7 palavras).
export const ESTEIRAS: Esteira[] = [
  {
    id: 'edicao',
    slug: 'edicao-de-video',
    nome: 'Edição de vídeo pra YouTube e Reels',
    curto: 'Edição de vídeo',
    frase: 'Corta as pausas e põe legenda, zoom, trilha e efeito sonoro.',
    linha: 'Do vídeo bruto ao pronto.',
    paraQuem: 'Pra criador de conteúdo e editor',
    recebe: [
      'O vídeo pronto, vertical ou horizontal',
      'Pausa e fala repetida cortadas',
      'Legenda, zoom, trilha e efeito sonoro',
      'Um relatório com o volume medido',
    ],
    precisa: [
      'O vídeo bruto e, se tiver, o roteiro',
      'Trilha e efeitos com licença pro seu canal',
    ],
    passos: [
      { nome: 'Material', texto: 'O bruto, o roteiro e o formato.' },
      { nome: 'Decupagem', texto: 'Marca o melhor take de cada fala.' },
      { nome: 'Montagem', texto: 'Monta na ordem e corta o silêncio.' },
      { nome: 'Legenda, zoom e som', texto: 'Tudo no tempo da voz.' },
      { nome: 'Conferência', texto: 'Um script mede o áudio e a legenda.' },
      { nome: 'Sua aprovação', texto: 'Só exporta com o seu ok.' },
    ],
    preco: 49700,
    lancamento: 39700,
    link: null,
    uso: 'pesado',
    icone: 'claquete',
    aviso: 'Use só trilha e efeito que você tem licença pra publicar.',
  },
  {
    id: 'vsl',
    slug: 'roteiro-de-vsl',
    nome: 'Roteiro de vídeo de vendas (VSL)',
    curto: 'Roteiro de VSL',
    frase: 'Escreve o roteiro do vídeo que vende seu curso ou produto.',
    linha: 'O roteiro do vídeo que vende.',
    paraQuem: 'Pra quem vende curso ou produto on-line',
    recebe: [
      'O roteiro bloco a bloco, com fala e tela',
      'Cinco ideias centrais pra escolher antes',
      'Dez críticos, com um fiscal de anúncio',
    ],
    precisa: ['O que o produto entrega, a oferta e a garantia'],
    passos: [
      { nome: 'Briefing', texto: 'Produto, público, oferta e garantia.' },
      { nome: 'Voz do público', texto: 'As frases do seu público, com link.' },
      { nome: 'Ideias centrais', texto: 'Cinco caminhos. Você escolhe um.' },
      { nome: 'Esqueleto', texto: 'Os blocos, com o tempo de cada um.' },
      { nome: 'Roteiro e banca', texto: 'Dez críticos e um juiz.' },
      { nome: 'Sua aprovação', texto: 'O seu ok fecha o roteiro.' },
    ],
    preco: 19700,
    link: null,
    uso: 'leve',
    icone: 'foguete',
    aviso: 'Gravar e editar ficam com você. O anúncio, quem aprova é a plataforma.',
  },
  {
    id: 'estudo',
    slug: 'estudo-de-mercado',
    nome: 'Estudo de mercado em slides',
    curto: 'Estudo de mercado',
    frase: 'Compara a empresa com os concorrentes e aponta onde ela pode crescer.',
    linha: 'Onde a sua empresa pode crescer.',
    paraQuem: 'Pra consultor, agência e dono de empresa',
    recebe: [
      'Os slides em PDF e em PowerPoint',
      'Cada dado com a fonte e uma nota de confiança',
      'Onde crescer, com projeção em três cenários',
    ],
    precisa: ['O nome da empresa e o que só o dono sabe'],
    passos: [
      { nome: 'Briefing', texto: 'O que a empresa é e onde dói.' },
      { nome: 'Pesquisa', texto: 'Cada dado com link e nota.' },
      { nome: 'Dados conferidos', texto: 'O que não se sustenta cai.' },
      { nome: 'Análise e projeção', texto: 'Contas refeitas por um crítico.' },
      { nome: 'Slides', texto: 'Uma ideia por slide.' },
      { nome: 'Sua aprovação', texto: 'Você olha o PDF inteiro.' },
    ],
    preco: 19700,
    link: null,
    uso: 'pesado',
    icone: 'grafico',
    aviso: 'A projeção mostra a premissa de cada número. Imposto e conta fiscal ficam com o contador.',
  },
  {
    id: 'site',
    slug: 'criacao-de-site',
    nome: 'Criação de site',
    curto: 'Criação de site',
    frase: 'Cria o site do seu negócio e coloca no ar.',
    linha: 'Seu site pronto e no ar.',
    paraQuem: 'Pra pequeno negócio e profissional autônomo',
    recebe: [
      'O site no ar, conferido no celular',
      'Os arquivos do site, que ficam com você',
      'Três telas pra escolher antes do código',
      'Revisão de segurança antes de publicar',
    ],
    precisa: [
      'O que o negócio faz, fotos e o logo',
      'Domínio próprio, se quiser: R$ 40 por ano, à parte',
      'Loja ou área de cliente pode pedir hospedagem paga',
    ],
    passos: [
      { nome: 'Briefing', texto: 'Objetivo, público e páginas.' },
      { nome: 'Plano', texto: 'O mapa das páginas.' },
      { nome: 'Três telas', texto: 'Você escolhe uma.' },
      { nome: 'Construção', texto: 'Copiando a tela escolhida.' },
      { nome: 'Segurança e conferência', texto: 'Revisão e print de cada página.' },
      { nome: 'Publicação', texto: 'Vai pro ar com o seu ok.' },
    ],
    preco: 19700,
    link: null,
    uso: 'pesado',
    icone: 'globo',
  },
  {
    id: 'identidade',
    slug: 'logo-e-identidade-visual',
    nome: 'Logo e identidade visual',
    curto: 'Logo e identidade',
    frase: 'Pergunta sobre seu negócio e desenha opções de logo pra escolher.',
    linha: 'Opções de logo pra você escolher.',
    paraQuem: 'Pra marca nova ou que vai mudar',
    recebe: [
      'O logo em arquivo pra tela e pra gráfica',
      'Cores e fontes, com a licença anotada',
      'O manual da marca',
      'O que conferir no INPI antes de registrar',
    ],
    precisa: ['A história do negócio e o logo de hoje, se tiver'],
    passos: [
      { nome: 'Briefing', texto: 'O negócio, nas suas palavras.' },
      { nome: 'História', texto: 'O que não pode mudar.' },
      { nome: 'Mercado', texto: 'O lugar-comum do seu ramo.' },
      { nome: 'Esboços', texto: 'De 8 a 12 caminhos. Você escolhe.' },
      { nome: 'Cores e fontes', texto: 'Testadas em peças de verdade.' },
      { nome: 'Manual', texto: 'As pranchas e os arquivos.' },
    ],
    preco: 19700,
    link: null,
    uso: 'pesado',
    icone: 'pincel',
    aviso: 'O registro no INPI é com você ou com um advogado.',
  },
  {
    id: 'contrato',
    slug: 'redacao-de-contrato',
    nome: 'Redação de contrato',
    curto: 'Redação de contrato',
    frase: 'Monta o contrato pelo que você contar e marca as cláusulas arriscadas.',
    linha: 'Contrato claro, com o risco marcado.',
    paraQuem: 'Pra prestador de serviço e pequena empresa',
    recebe: [
      'O contrato em PDF, em linguagem clara',
      'As cláusulas arriscadas marcadas, com o motivo',
      'O que o advogado precisa olhar',
    ],
    precisa: ['As partes, o que se contrata, valores e prazos'],
    passos: [
      { nome: 'Conversa', texto: 'Partes, objeto, valores e prazos.' },
      { nome: 'Referência', texto: 'A lei que vale, com a origem.' },
      { nome: 'Minuta', texto: 'A primeira versão inteira.' },
      { nome: 'Revisão', texto: 'Críticos leem como a outra parte.' },
      { nome: 'Cláusulas', texto: 'Multa, rescisão, dados e foro.' },
      { nome: 'Seu advogado', texto: 'Leva antes de assinar. O parecer não está incluso.' },
    ],
    preco: 9700,
    link: null,
    uso: 'leve',
    icone: 'contrato',
    aviso: 'Não substitui advogado. O parecer final é de um advogado habilitado.',
  },
  {
    id: 'roteiro',
    slug: 'roteiro-de-video-curto',
    nome: 'Roteiro de vídeo curto',
    curto: 'Roteiro de vídeo curto',
    frase: 'Levanta várias ideias pro seu tema e escreve a que você escolher.',
    linha: 'Ideias e roteiro pro seu tema.',
    paraQuem: 'Pra quem posta Reels, TikTok e Shorts',
    recebe: [
      'De 3 a 5 premissas de uma linha',
      'O roteiro com falas e cenas',
      'Onde o público rolaria o feed',
    ],
    precisa: ['Um tema, mesmo que seja uma linha'],
    passos: [
      { nome: 'Tema', texto: 'Conversa sobre a ideia.' },
      { nome: 'Premissas', texto: 'Você fica com uma.' },
      { nome: 'Estrutura', texto: 'O gancho e os blocos.' },
      { nome: 'Rascunho', texto: 'O roteiro inteiro.' },
      { nome: 'Crítica', texto: 'Onde a piada não cai.' },
      { nome: 'Sua aprovação', texto: 'O seu ok pra gravar.' },
    ],
    preco: 0,
    link: null,
    uso: 'leve',
    icone: 'caneta',
  },
];

export const VENDIDAS = ESTEIRAS.filter((e) => e.preco > 0);
// A loja abre quando a primeira esteira ganha link de compra. Só aceita https num domínio de pagamento conhecido.
const HOSTS_LOJA = ['pay.kiwify.com.br', 'kiwify.app', 'www.mercadopago.com.br', 'mpago.la'];
for (const e of ESTEIRAS) {
  if (e.link === null) continue;
  const u = new URL(e.link);
  if (u.protocol !== 'https:' || !HOSTS_LOJA.includes(u.hostname)) {
    throw new Error(`Link de compra da esteira ${e.id} fora da lista de pagamento: ${e.link}`);
  }
}
export const LOJA_ABERTA = ESTEIRAS.some((e) => !!e.link);
export const porId = (id: string): Esteira => ESTEIRAS.find((e) => e.id === id)!;

// "R$ 1.234" sem centavo quando é inteiro
export const reais = (centavos: number): string =>
  'R$ ' + (centavos / 100).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
export const precoAgora = (e: Esteira): number => e.lancamento ?? e.preco;

// O Claude é da pessoa, contratado direto com a Anthropic. Preços lidos em claude.com/pricing em 03/12/2026, em dólar
// e sem imposto. Mudou lá, muda aqui.
export const CLAUDE = { lidoEm: '3 de dezembro de 2026', pro: 'US$ 20', proAnual: 'US$ 17', max: 'US$ 100' };
