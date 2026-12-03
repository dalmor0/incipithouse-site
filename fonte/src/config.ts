// Tudo que muda de versão pra versão fica aqui.
export const SITE = {
  nome: 'Incipit House',
  marca: 'Incipit',
  dominio: 'incipithouse.com.br',
  slogan: 'A casa onde tudo começa!',
};

// Download do Incipit Instalador: release público dalmor0/incipit-releases (só README e releases, sem código).
// O link /latest/download/ sempre pega a versão mais nova; o SHA-256 é o do arquivo da versão abaixo.
// Release novo: trocar sha256, versao e tamanho aqui. null volta a levar todo botão pra /baixar.
export const DOWNLOAD: {
  url: string | null;
  sha256: string | null;
  versao: string | null;
  arquivo: string;
  tamanho: string;
  sistema: string;
} = {
  url: 'https://github.com/dalmor0/incipit-releases/releases/latest/download/IncipitSetup.exe',
  sha256: 'aff22636916c0e0dc79e4836e0f44b1777055453c986565fc6dbc5eed54ee88a',
  versao: '0.2.2',
  arquivo: 'IncipitSetup.exe',
  tamanho: '0,7 MB',
  sistema: 'Windows 10 e 11',
};

// Contato oficial (Gustavo, 17/11): só e-mail. Não tem WhatsApp da empresa, então ele não aparece no site.
export const CONTATO: { email: string } = {
  email: 'contato@incipithouse.com.br',
};

// Código do Incipit Play (AGPL, base chiaki-ng). Repo aberto em 17/11, junto com o release v3.
export const CODIGO_PLAY: string | null = 'https://github.com/dalmor0/incipit-play';

export const linkBaixar = (): string => DOWNLOAD.url ?? '/baixar';
// espaço que não quebra dentro de cada item: a linha só quebra num " · "
const junto = (t: string): string => t.replaceAll(' ', ' ');
// o espaço antes do ponto também não quebra: a linha quebra depois do " · ", nunca começa com ponto (28/11)
export const META_DOWNLOAD = `${junto(DOWNLOAD.sistema)} · ${junto(DOWNLOAD.tamanho)} · grátis`;
// Gustavo, 28/11: "cadê o de macbook e celular no site?". Não existe versão de Mac nem de celular: só o aviso, sem data.
export const OUTROS_SISTEMAS = 'Mac e celular: em breve.';

// Venda pelo Mercado Pago (ficha EMPRESA/fichas/2026-11-17-incipit-monetizacao.md, no DAL-MORO).
// ligada = false: o site segue como hoje (o vitalício sai por e-mail). Ligar só depois do
// PRODUTO-APP/MONETIZACAO-LIGAR.md (servidor de licença no ar e chave real do Mercado Pago) e com o sim do Gustavo.
// Pra testar na máquina: PUBLIC_VENDA=1 PUBLIC_LICENCA_API=http://127.0.0.1:8799 pnpm build.
export const VENDA: { ligada: boolean; api: string } = {
  ligada: import.meta.env.PUBLIC_VENDA === '1',
  api: (import.meta.env.PUBLIC_LICENCA_API as string | undefined) || 'https://incipit-licenca.incipithouse.workers.dev',
};

// Quem vende (vai nos termos). Aparece quando a venda abre (VENDA.ligada ou alguma esteira com link em src/esteiras.ts);
// aí, com algum campo null, o build para (src/pages/termos.astro), pra nunca vender sem razão social e CNPJ na página.
export const EMPRESA: { razao: string | null; cnpj: string | null; cidade: string | null } = {
  razao: '49.803.327 GUSTAVO JANNUZI DAL MORO', // cartão CNPJ (Drive, CNPJ.pdf), 17/11
  cnpj: '49.803.327/0001-90',
  cidade: 'São Paulo, SP',
};
