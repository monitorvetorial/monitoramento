export type RouteKey = 'login' | 'formulario' | 'painel' | 'dashboard' | 'gestao';

export type NavItem = {
  key: RouteKey;
  label: string;
  path: string;
};

export type CityOption = {
  value: string;
  sigla: string;
  grupo: string;
};

export const navItems: NavItem[] = [
  { key: 'formulario', label: 'Inserir TTK', path: '/formulario' },
  { key: 'painel', label: 'Painel', path: '/painel' },
  { key: 'dashboard', label: 'Dashboard', path: '/dashboard' },
  { key: 'gestao', label: 'Gestão', path: '/gestao' },
  { key: 'login', label: 'Login', path: '/login' }
];

export const causes = [
  'ABALROAMENTO',
  'ATAQUE DE ANIMAIS',
  'CABO BAIXO',
  'CAIXA NÃO LOCALIZADA',
  'CAIXA SEM CONECTIVIDADE',
  'CARGA ALTA',
  'CBLI DANIFICADO',
  'CEO DANIFICADA',
  'CONCESSIONÁRIA ELÉTRICA',
  'CTO ATENUADA',
  'CTO DANIFICADA',
  'CUNHA QUEBRADA',
  'DEFEITO SPLITTER',
  'ESCAVAÇÃO DE TERCEIROS',
  'FIBRA QUEBRADA',
  'FORA DE SERVIÇO',
  'FURTO',
  'FUSÃO ATENUADA',
  'INCÊNDIO',
  'MANOBRA DE CTO',
  'MANOBRA DE PORTA',
  'NÃO LISTADO',
  'OBRA TERCEIROS',
  'OPERAÇÃO TERCEIROS',
  'PODA ÁRVORE',
  'PORTA COM DEFEITO',
  'QUEDA ÁRVORE',
  'SPLITER INVERTIDO',
  'TROCA DE POSTE',
  'VANDALISMO'
];

export const cities: CityOption[] = [
  { value: 'Alegrete', sigla: 'ALG', grupo: 'SUL' },
  { value: 'Bagé', sigla: 'BGE', grupo: 'SUL' },
  { value: 'Cachoeira do Sul', sigla: 'CCR', grupo: 'NORTE' },
  { value: 'Camaquã', sigla: 'CAM', grupo: 'SUL' },
  { value: 'Canela', sigla: 'CEN', grupo: 'SERRA' },
  { value: 'Capão da Canoa', sigla: 'KDK', grupo: 'SERRA' },
  { value: 'Carazinho', sigla: 'CIO', grupo: 'NORTE' },
  { value: 'Carlos Barbosa', sigla: 'CLB', grupo: 'SERRA' },
  { value: 'Charqueadas', sigla: 'CQU', grupo: 'TAQUARI' },
  { value: 'Dois Irmãos', sigla: 'DSR', grupo: 'SERRA' },
  { value: 'Erechim', sigla: 'ERE', grupo: 'NORTE' },
  { value: 'Estrela', sigla: 'ETA', grupo: 'TAQUARI' },
  { value: 'Flores da Cunha', sigla: 'FCA', grupo: 'SERRA' },
  { value: 'Garibaldi', sigla: 'GRD', grupo: 'SERRA' },
  { value: 'Gramado', sigla: 'GDO', grupo: 'SERRA' },
  { value: 'Igrejinha', sigla: 'IJH', grupo: 'SERRA' },
  { value: 'Ijuí', sigla: 'IJU', grupo: 'NORTE' },
  { value: 'Ivoti', sigla: 'IVO', grupo: 'SERRA' },
  { value: 'Lagoa Vermelha', sigla: 'LVH', grupo: 'SERRA' },
  { value: 'Lajeado', sigla: 'LJO', grupo: 'TAQUARI' },
  { value: 'Nova Petrópolis', sigla: 'NVP', grupo: 'SERRA' },
  { value: 'Osório', sigla: 'OSR', grupo: 'SERRA' },
  { value: 'Palmeira das Missões', sigla: 'PMM', grupo: 'NORTE' },
  { value: 'Santa Rosa', sigla: 'SRO', grupo: 'NORTE' },
  { value: 'Santana do Livramento', sigla: 'SIV', grupo: 'SUL' },
  { value: 'Santo Ângelo', sigla: 'SAN', grupo: 'NORTE' },
  { value: 'São Marcos', sigla: 'SCS', grupo: 'SERRA' },
  { value: 'Sarandi', sigla: 'SRD', grupo: 'NORTE' },
  { value: 'Taquara', sigla: 'TQR', grupo: 'SERRA' },
  { value: 'Teutônia', sigla: 'TUN', grupo: 'TAQUARI' },
  { value: 'Torres', sigla: 'TES', grupo: 'SERRA' },
  { value: 'Tramandaí', sigla: 'TRI', grupo: 'SERRA' },
  { value: 'Três de Maio', sigla: 'TMI', grupo: 'NORTE' },
  { value: 'Uruguaiana', sigla: 'UGN', grupo: 'SUL' },
  { value: 'Vacaria', sigla: 'VAA', grupo: 'SERRA' },
  { value: 'Venâncio Aires', sigla: 'VAI', grupo: 'TAQUARI' },
  { value: 'Veranópolis', sigla: 'VNS', grupo: 'SERRA' },
  { value: 'Xangri-lá', sigla: 'XNLA', grupo: 'SERRA' }
];
