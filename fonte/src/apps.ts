// Os apps da família, com o texto do Instalador (PRODUTO-APP/incipit-instalador/ui/catalogo.js) e o print real.
// print: arquivo em public/img (sem extensão nem largura). null = ainda sem print limpo (lugar marcado).
export interface App {
  id: 'hub' | 'code' | 'play';
  nome: string;
  linha: string;
  pintura: string;
  print: string | null;
  printAlt: string;
  casa: string; // print da sala do app no Início
  casaAlt: string;
  w: number;
  h: number;
  emBreve?: boolean; // ainda não instala pelo Instalador
  casaH?: number; // altura do print da sala, quando ele é recortado
}

export const APPS: App[] = [
  {
    id: 'hub',
    nome: 'Incipit Hub',
    linha: 'A central da sua empresa: o que está andando, o que espera decisão e quem está em cada mesa.',
    pintura: '02-inicio',
    print: 'hub-inicio',
    printAlt: 'Tela Início do Incipit Hub numa empresa de demonstração: agenda do dia, trabalhos que vencem hoje e o atendimento',
    casa: 'hub-trabalhos',
    casaAlt: 'Tela Trabalhos do Incipit Hub numa empresa de demonstração, com as colunas A fazer, Andando e Feito',
    w: 1440,
    h: 900,
    emBreve: true,
  },
  {
    id: 'code',
    nome: 'Incipit Code',
    linha: 'Seus ajudantes trabalhando lado a lado, cada um no seu terminal, e agora com conversa por voz.',
    pintura: '06-maquina',
    print: 'code-conversa-navegador',
    printAlt: 'Tela Conversa do Incipit Code: o Construtor trabalhando na página de uma padaria de exemplo, com o passo a passo e a página aberta no navegador do app',
    casa: 'code-conversa-navegador',
    casaAlt: 'Tela Conversa do Incipit Code: o Construtor fazendo a página de uma padaria de exemplo, com o passo a passo e a página aberta no navegador do app',
    w: 1008,
    h: 816,
  },
  {
    id: 'play',
    nome: 'Incipit Play',
    linha: 'Jogue o seu PlayStation, Xbox ou Switch no computador e guarde os melhores lances.',
    pintura: '03-empresa',
    print: 'play-clipes',
    printAlt: 'Tela de Clipes do Incipit Play, com o atalho Alt+F8 pronto pra clipar, a edição automática marcada como em breve e um clipe do PS5 salvo',
    casa: 'play-playstation',
    casaH: 480,
    casaAlt: 'Aba PlayStation do Incipit Play: um PS5 da rede achado, em repouso, com os botões PIN do console e Jogar',
    w: 1280,
    h: 800,
  },
];

export const srcset = (nome: string, a: number, b: number) => `/img/${nome}-${a}.webp ${a}w, /img/${nome}-${b}.webp ${b}w`;

// Dado estruturado de cada app (schema.org/SoftwareApplication)
export const ldApp = (a: App) => ({
  '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: a.nome, description: a.linha,
  operatingSystem: 'Windows 10, Windows 11', applicationCategory: a.id === 'play' ? 'GameApplication' : 'BusinessApplication',
  url: `https://incipithouse.com.br/${a.id}`, publisher: { '@type': 'Organization', name: 'Incipit House' },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
});
