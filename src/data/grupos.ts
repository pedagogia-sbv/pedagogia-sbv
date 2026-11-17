export type GrupoConhecimento =
  | 'Fundamentos da Educação'
  | 'Didática e Metodologia'
  | 'Políticas Públicas'
  | 'Linguagens e Tecnologias'
  | 'Letramento Acadêmico'
  | 'Educação Inclusiva';

export interface GrupoInfo {
  nome: GrupoConhecimento;
  key: string;
  mermaid: string;
  badge: string;
  card: string;
  text: string;
  swatch: string;
  descricao: string;
  conhecimentos: string[];
}

export const grupos: Record<GrupoConhecimento, GrupoInfo> = {
  'Fundamentos da Educação': {
    nome: 'Fundamentos da Educação',
    key: 'grpAlgProg',
    mermaid: 'fill:#ffedd5,stroke:#ea580c,stroke-width:2px,color:#9a3412',
    badge: 'bg-orange-500/15 text-orange-300 ring-orange-500/30',
    card: 'border-orange-500/40',
    text: 'text-orange-400',
    swatch: 'bg-orange-200 border-orange-500',
    descricao: '...',
    conhecimentos: [
      'Raciocínio lógico e resolução de problemas',
      'Programação estruturada e modularização',
      'Programação orientada a objetos',
      'Tratamento de exceções e depuração',
      'Estruturas de dados lineares e não lineares',
    ],
  },
  'Didática e Metodologia': {
    nome: 'Didática e Metodologia',
    key: 'grpWeb',
    mermaid: 'fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d',
    badge: 'bg-green-500/15 text-green-300 ring-green-500/30',
    card: 'border-green-500/40',
    text: 'text-green-400',
    swatch: 'bg-green-200 border-green-500',
    descricao: '...',
    conhecimentos: [
      'A Didática como campo do conhecimento e suas implicações para a formação do pedagogo',
      'Programação de scripts para o cliente (JavaScript)',
      'Arquitetura e desenvolvimento web front-end e back-end',
      'Consumo e criação de serviços web e APIs',
      'Frameworks de desenvolvimento web e usabilidade',
    ],
  },
  'Políticas Públicas': {
    nome: 'Políticas Públicas',
    key: 'grpMobile',
    mermaid: 'fill:#bbf7d0,stroke:#15803d,stroke-width:2px,color:#14532d',
    badge: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
    card: 'border-emerald-600/40',
    text: 'text-emerald-300',
    swatch: 'bg-emerald-200 border-emerald-500',
    descricao: '...',
    conhecimentos: [
      'Desenvolvimento de aplicações para plataformas móveis',
      'Alocação de recursos e gerenciamento de ciclo de vida',
      'Design e implementação de interfaces responsivas',
      'Uso de sensores e recursos nativos do dispositivo',
      'Integração e consumo de serviços remotos em mobilidade',
    ],
  },
  'Linguagens e Tecnologias': {
    nome: 'Linguagens e Tecnologias',
    key: 'grpBD',
    mermaid: 'fill:#fef9c3,stroke:#ca8a04,stroke-width:2px,color:#713f12',
    badge: 'bg-yellow-500/15 text-yellow-300 ring-yellow-500/30',
    card: 'border-yellow-500/40',
    text: 'text-yellow-400',
    swatch: 'bg-yellow-200 border-yellow-500',
    descricao: '...',
    conhecimentos: [
      'Modelagem conceitual, lógica e física de dados',
      'Normalização e formas normais',
      'Linguagem de consulta estruturada (SQL)',
      'Controle de transações, concorrência e integridade',
      'Segurança de dados e armazenamento avançado',
    ],
  },
  'Letramento Acadêmico': {
    nome: 'Letramento Acadêmico',
    key: 'grpAnaliseSoft',
    mermaid: 'fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#4c1d95',
    badge: 'bg-purple-500/15 text-purple-300 ring-purple-500/30',
    card: 'border-purple-500/40',
    text: 'text-purple-400',
    swatch: 'bg-purple-200 border-purple-500',
    descricao: '...',
    conhecimentos: [
      'Engenharia de requisitos e elicitação',
      'Modelagem orientada a objetos com UML',
      'Processos ágeis de desenvolvimento de software',
      'Testes de software, garantia e controle de qualidade',
      'Interação humano-computador e usabilidade',
    ],
  },
  'Educação Inclusiva': {
    nome: 'Educação Inclusiva',
    key: 'grpInfra',
    mermaid: 'fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#075985',
    badge: 'bg-sky-500/15 text-sky-300 ring-sky-500/30',
    card: 'border-sky-500/40',
    text: 'text-sky-400',
    swatch: 'bg-sky-200 border-sky-500',
    descricao: '...',
    conhecimentos: [
      'Arquitetura de hardware e sistemas operacionais',
      'Redes de computadores, protocolos e roteamento',
      'Instalação e administração de servidores web',
      'Segurança da informação, criptografia e auditoria',
      'Sistemas distribuídos e embarcados',
    ],
  },
};

export const listaGrupos = Object.values(grupos);
