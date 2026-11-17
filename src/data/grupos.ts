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
    key: 'grpFundEdu',
    mermaid: 'fill:#ffedd5,stroke:#ea580c,stroke-width:2px,color:#9a3412',
    badge: 'bg-orange-500/15 text-orange-300 ring-orange-500/30',
    card: 'border-orange-500/40',
    text: 'text-orange-400',
    swatch: 'bg-orange-200 border-orange-500',
    descricao: '...',
    conhecimentos: [
      'Concepções gerais de educação: abordagem histórica, filosófica e sociológica',
      'Tendências pedagógicas: perspectivas filosóficas, históricas, psicológicas e sociológicas',
      'Educação e profissão docente: construção histórico-política e desafios atuais',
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
      'Conhecimento científico e transposição didática',
      'Organização do trabalho pedagógico: tempos, recursos, espaços e dificuldades',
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
      'Política públicas, organização e financiamento da educação brasileira',
      'Legislação educacional',
      'Tendências pedagógicas na organização curricular: implicações nas proposições curriculares oficiais',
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
      'Língua Portuguesa: leitura e produção de textos',
      'Gêneros profissionais: leitura e produção de textos',
      'Literatura infantojuvenil: obras, autores, modos de ler e de produzir',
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
      'Especificidades da pesquisa em educação',
      'Metodologia do trabalho científico',
      'Linguagem científica, pedagógica e educacional',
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
      'O paradigma da Educação Inclusiva e suas implicações para o direito à educação: perspectivas formal e crítica',
      'Fundamentos históricos, políticos e pedagógicos da Educação Especial e do Atendimento Educacional Especializado',
      'Dificuldades de Aprendizagem: conceituação e atuação pedagógica',
    ],
  },
};

export const listaGrupos = Object.values(grupos);
