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

export const ESTEIRAS: Esteira[] = [
  {
    id: 'edicao',
    slug: 'edicao-de-video',
    nome: 'Edição de vídeo pra YouTube e Reels',
    curto: 'Edição de vídeo',
    frase: 'Corta as pausas e põe legenda, zoom, trilha e efeito sonoro.',
    paraQuem: 'Pra criador de conteúdo e editor',
    recebe: [
      'O vídeo vertical pro Reels e pro TikTok, ou horizontal pro YouTube',
      'Silêncio e fala repetida cortados, com o melhor take de cada trecho',
      'Legenda no tempo da voz, zoom nas marcas do roteiro, trilha abaixo da fala e efeito sonoro no corte',
      'Um relatório da conferência, com o volume medido, antes de você assistir',
    ],
    precisa: [
      'O vídeo bruto gravado e, se tiver, o roteiro',
      'A trilha e os efeitos sonoros que você tem licença pra usar no seu canal',
    ],
    passos: [
      { nome: 'Material', texto: 'Junta o bruto, o roteiro e o formato: vertical ou horizontal.' },
      { nome: 'Decupagem', texto: 'Transcreve tudo e marca o melhor take de cada fala.' },
      { nome: 'Montagem', texto: 'Monta na ordem do roteiro e corta o silêncio que sobra.' },
      { nome: 'Legenda, zoom e som', texto: 'Legenda no tempo da voz, zoom, trilha e efeito no corte.' },
      { nome: 'Conferência', texto: 'Um script mede o áudio e a posição da legenda e reprova o que estiver fora.' },
      { nome: 'Sua aprovação', texto: 'Você assiste inteiro. Só exporta com o seu ok.' },
    ],
    preco: 49700,
    lancamento: 39700,
    link: null,
    uso: 'pesado',
    icone: 'claquete',
    aviso: 'A esteira encaixa a trilha e os efeitos no vídeo. A licença de cada áudio é de quem fornece: use só o que você pode publicar no seu canal.',
  },
  {
    id: 'vsl',
    slug: 'roteiro-de-vsl',
    nome: 'Roteiro de vídeo de vendas (VSL)',
    curto: 'Roteiro de VSL',
    frase: 'Escreve o roteiro do vídeo que vende seu curso ou produto.',
    paraQuem: 'Pra quem vende curso ou produto on-line',
    recebe: [
      'O roteiro bloco a bloco, com o que falar e o que mostrar na tela',
      'Cinco ideias centrais pra você escolher antes de o roteiro inteiro ser escrito',
      'A leitura de dez críticos, entre eles um fiscal que marca promessa exagerada e frase arriscada pra anúncio',
    ],
    precisa: ['O que o seu produto entrega de verdade, a oferta e a garantia'],
    passos: [
      { nome: 'Briefing', texto: 'Produto, público, oferta e garantia. A promessa fica do tamanho do produto.' },
      { nome: 'Voz do público', texto: 'Junta as frases que o seu público usa, com o link de onde saíram.' },
      { nome: 'Ideias centrais', texto: 'Cinco caminhos com a abertura escrita. Você escolhe um.' },
      { nome: 'Esqueleto', texto: 'Os blocos com o tempo de cada um, pra você aprovar em um minuto.' },
      { nome: 'Roteiro e banca', texto: 'Dez críticos leem em paralelo e um juiz junta o que consertar.' },
      { nome: 'Sua aprovação', texto: 'Você lê a versão inteira. O seu ok fecha o roteiro.' },
    ],
    preco: 19700,
    link: null,
    uso: 'leve',
    icone: 'foguete',
    aviso: 'A esteira escreve o roteiro. Gravar e editar o vídeo fica com você, e a aprovação do anúncio é sempre da plataforma onde ele roda.',
  },
  {
    id: 'estudo',
    slug: 'estudo-de-mercado',
    nome: 'Estudo de mercado em slides',
    curto: 'Estudo de mercado',
    frase: 'Compara a empresa com os concorrentes e aponta onde ela pode crescer.',
    paraQuem: 'Pra consultor, agência e dono de empresa',
    recebe: [
      'Os slides em PDF e em PowerPoint, prontos pra apresentar',
      'Cada dado com o link da fonte e uma nota de confiança',
      'Caminhos de crescimento e uma projeção em três cenários, com a premissa de cada número escrita',
    ],
    precisa: ['O nome da empresa estudada e o que só o dono sabe (números, clientes, o que dói)'],
    passos: [
      { nome: 'Briefing', texto: 'O que a empresa é, onde dói e o que não se acha na internet.' },
      { nome: 'Pesquisa', texto: 'Cada dado com link e nota de confiança: alta, média ou baixa.' },
      { nome: 'Dados conferidos', texto: 'Um crítico confirma e outro contesta. O que não se sustenta cai.' },
      { nome: 'Análise e projeção', texto: 'Caminhos de crescimento, com as contas refeitas por um crítico de finanças.' },
      { nome: 'Slides', texto: 'Uma ideia por slide, título que já diz a conclusão, cada página olhada.' },
      { nome: 'Sua aprovação', texto: 'Você olha o PDF inteiro, como o cliente vai ver.' },
    ],
    preco: 19700,
    link: null,
    uso: 'pesado',
    icone: 'grafico',
    aviso: 'A projeção mostra cenários com a premissa de cada número. Imposto e conta fiscal ficam com o contador.',
  },
  {
    id: 'site',
    slug: 'criacao-de-site',
    nome: 'Criação de site',
    curto: 'Criação de site',
    frase: 'Cria o site do seu negócio e coloca no ar.',
    paraQuem: 'Pra pequeno negócio e profissional autônomo',
    recebe: [
      'O site no ar, conferido no computador e no celular',
      'Os arquivos do site, que ficam com você',
      'Três telas em imagem pra você escolher a cara antes de qualquer código',
      'Uma revisão de segurança feita antes de publicar',
    ],
    precisa: [
      'O que o negócio faz, fotos e o logo, se tiver',
      'Um domínio, se quiser endereço próprio: o .com.br custa R$ 40 por ano no Registro.br, pago à parte',
      'Hospedagem: site simples cabe numa hospedagem grátis; loja ou área de cliente pode pedir um plano pago, à parte',
    ],
    passos: [
      { nome: 'Briefing', texto: 'Objetivo, público, páginas e os sites que você gosta.' },
      { nome: 'Plano', texto: 'O mapa das páginas e as palavras que o seu público procura.' },
      { nome: 'Três telas', texto: 'Três caras diferentes em imagem. Você escolhe uma.' },
      { nome: 'Construção', texto: 'Página por página, copiando a tela escolhida.' },
      { nome: 'Segurança e conferência', texto: 'Revisão de código e print de cada página no computador e no celular.' },
      { nome: 'Publicação', texto: 'Vai pro ar só com o seu ok.' },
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
    paraQuem: 'Pra negócio novo ou marca que quer mudar de cara',
    recebe: [
      'O logo em arquivo pra tela e pra gráfica',
      'Cores e fontes, com a licença de uso de cada fonte anotada',
      'O manual da marca, com as peças que o seu negócio usa de verdade',
      'A lista do que conferir no INPI antes de registrar a marca',
    ],
    precisa: ['A história do negócio e, se tiver, fotos antigas e o logo de hoje'],
    passos: [
      { nome: 'Briefing', texto: 'O que o negócio é, nas suas palavras, e onde a marca vai aparecer.' },
      { nome: 'História', texto: 'O que a marca já tem e o que não pode mudar.' },
      { nome: 'Mercado', texto: 'Como o seu ramo se apresenta e o lugar-comum a evitar.' },
      { nome: 'Esboços', texto: 'De 8 a 12 caminhos em preto e branco. Você escolhe dois ou três.' },
      { nome: 'Cores e fontes', texto: 'O sistema da marca testado em três peças de verdade.' },
      { nome: 'Manual', texto: 'As pranchas e o pacote de arquivos, com o seu ok.' },
    ],
    preco: 19700,
    link: null,
    uso: 'pesado',
    icone: 'pincel',
    aviso: 'A esteira aponta o risco de parecer com marca registrada. O registro no INPI é com você ou com um advogado.',
  },
  {
    id: 'contrato',
    slug: 'redacao-de-contrato',
    nome: 'Redação de contrato',
    curto: 'Redação de contrato',
    frase: 'Monta o contrato pelo que você contar e marca as cláusulas arriscadas.',
    paraQuem: 'Pra prestador de serviço e pequena empresa',
    recebe: [
      'O contrato em PDF, em linguagem clara, com valores e prazos tirados da conversa',
      'As cláusulas arriscadas marcadas, com o motivo de cada uma',
      'A lista do que o advogado precisa olhar antes da assinatura',
    ],
    precisa: ['Quem são as partes, o que está sendo contratado, valores e prazos'],
    passos: [
      { nome: 'Conversa', texto: 'Quem são as partes, o que se contrata, valores e prazos.' },
      { nome: 'Referência', texto: 'O tipo de contrato e a lei que vale pra ele, com a origem.' },
      { nome: 'Minuta', texto: 'A primeira versão inteira, em linguagem clara.' },
      { nome: 'Revisão', texto: 'Críticos leem como a outra parte e marcam o que vira briga.' },
      { nome: 'Cláusulas', texto: 'Lista fixa: partes, objeto, prazo, multa, rescisão, dados e foro.' },
      { nome: 'Seu advogado', texto: 'Você aprova e leva ao seu advogado antes de assinar. O parecer dele não está incluso.' },
    ],
    preco: 9700,
    link: null,
    uso: 'leve',
    icone: 'contrato',
    aviso: 'A esteira prepara o contrato e não substitui advogado. Quem dá o parecer final é um advogado habilitado.',
  },
  {
    id: 'roteiro',
    slug: 'roteiro-de-video-curto',
    nome: 'Roteiro de vídeo curto',
    curto: 'Roteiro de vídeo curto',
    frase: 'Levanta várias ideias pro seu tema e escreve a que você escolher.',
    paraQuem: 'Pra quem posta Reels, TikTok e Shorts',
    recebe: [
      'De 3 a 5 premissas de uma linha pra você descartar as manjadas',
      'O roteiro com as falas e as cenas',
      'Uma crítica que marca onde o público rolaria o feed',
    ],
    precisa: ['Um tema ou uma ideia, mesmo que seja uma linha só'],
    passos: [
      { nome: 'Tema', texto: 'Uma conversa curta sobre a ideia e o que já foi feito com ela.' },
      { nome: 'Premissas', texto: 'De 3 a 5 caminhos de uma linha. Você fica com um.' },
      { nome: 'Estrutura', texto: 'O gancho dos primeiros segundos e os blocos do vídeo.' },
      { nome: 'Rascunho', texto: 'O roteiro inteiro, com fala e cena.' },
      { nome: 'Crítica', texto: 'Uma leitura que marca onde a piada não cai e onde o público sai.' },
      { nome: 'Sua aprovação', texto: 'Você lê e dá o ok pra gravar.' },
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
