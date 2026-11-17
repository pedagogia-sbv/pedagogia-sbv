import { grupos } from './grupos';

export type Nivel = 'erro' | 'aviso' | 'pendencia';

export interface Achado {
  sigla: string;
  nivel: Nivel;
  mensagem: string;
}

export interface ItemVerificavel {
  data: {
    sigla: string;
    semestre: number | null;
    cargaHoraria: number;
    extensao: number;
    ead: number;
    presenciais: number;
    aulassemanais: number;
    prerequisitos: string[];
    essenciais?: string[];
  };
  body?: string;
  fm?: Record<string, string>;
}

export const VARIAVEIS_OBRIGATORIAS = [
  'sigla',
  'nome',
  'semestre',
  'tipo',
  'grupo',
  'presencial',
  'ead',
  'extensao',
  'cargaHoraria',
  'docentes',
  'aulassemanais',
  'totalaulas',
  'presenciais',
  'metodologia',
  'lab',
  'prerequisitos',
  'essenciais',
];

export function lerFrontmatter(texto: string): Record<string, string> {
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const campos: Record<string, string> = {};
  if (!m) return campos;
  for (const linha of m[1].split(/\r?\n/)) {
    const i = linha.indexOf(':');
    if (i > 0) campos[linha.slice(0, i).trim()] = linha.slice(i + 1).trim().replace(/^"|"$/g, '');
  }
  return campos;
}

const SECOES_OBRIGATORIAS = [
  'Ementa',
  'Objetivos',
  'Conteúdo programático',
  'Metodologia',
  'Avaliação',
  'Bibliografia básica',
  'Bibliografia complementar',
];

export const REGRAS: { titulo: string; nivel: Nivel; descricao: string }[] = [
  { titulo: 'Sigla duplicada', nivel: 'erro', descricao: 'Duas fichas com a mesma sigla.' },
  { titulo: 'Variáveis ausentes', nivel: 'erro', descricao: 'O frontmatter precisa ter: sigla, nome, semestre, tipo, grupo, presencial, ead, extensao, cargaHoraria, docentes, aulassemanais, totalaulas, presenciais, metodologia, lab, prerequisitos e essenciais.' },
  { titulo: 'Variáveis não previstas', nivel: 'aviso', descricao: 'Campos no frontmatter que não fazem parte da lista acima.' },
  { titulo: 'presencial × CH − EaD', nivel: 'erro', descricao: 'presencial deve ser igual a cargaHoraria − ead.' },
  { titulo: 'totalaulas × presenciais', nivel: 'erro', descricao: 'totalaulas deve ser igual a presenciais × 20 (semanas).' },
  { titulo: 'tipo × semestre', nivel: 'aviso', descricao: 'tipo deve ser "Obrigatório" quando há semestre; quando não há, "Optativo" ou "Eletivo".' },
  { titulo: 'Carga horária × presenciais + EaD', nivel: 'erro', descricao: 'A carga horária total deve ser igual a presenciais × 15 h + EaD.' },
  { titulo: 'Aulas semanais × 15', nivel: 'erro', descricao: 'aulassemanais × 15 h deve ser igual à carga horária total.' },
  { titulo: 'Extensão e EaD', nivel: 'erro', descricao: 'Extensão e EaD não podem ser maiores que a carga horária total.' },
  { titulo: 'Pré-requisito inexistente', nivel: 'erro', descricao: 'Todo pré-requisito deve ser a sigla de um componente cadastrado.' },
  { titulo: 'Ordem dos pré-requisitos', nivel: 'aviso', descricao: 'Um pré-requisito deve estar em semestre anterior ao do componente que o exige.' },
  { titulo: 'Seção obrigatória ausente', nivel: 'erro', descricao: 'O .md precisa ter os títulos ## Ementa, ## Objetivos, ## Conteúdo programático, ## Metodologia, ## Avaliação, ## Bibliografia básica e ## Bibliografia complementar.' },
  { titulo: 'Ordem das seções', nivel: 'aviso', descricao: 'As seções devem aparecer na mesma ordem do modelo (SBVCOEX).' },
  { titulo: 'Seção obrigatória vazia', nivel: 'pendencia', descricao: 'As seções obrigatórias existem, mas não têm conteúdo.' },
  { titulo: 'Seções em construção', nivel: 'pendencia', descricao: 'Lista as seções (## ...) do texto que ainda contêm "Em reformulação".' },
  { titulo: 'Conhecimentos essenciais ausentes', nivel: 'aviso', descricao: 'O componente não possui nenhum conhecimento essencial listado no frontmatter (essenciais).' },
  { titulo: 'Conhecimento essencial inválido', nivel: 'erro', descricao: 'O componente possui um conhecimento essencial que não está cadastrado no grupo de conhecimento correspondente.' },
  { titulo: 'Conhecimentos essenciais não contemplados', nivel: 'aviso', descricao: 'Existem conhecimentos essenciais cadastrados nos grupos de conhecimento que ainda não foram definidos em nenhum componente curricular.' },
];

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

const indiceSecao = (titulo: string) => SECOES_OBRIGATORIAS.findIndex(o => norm(titulo).startsWith(norm(o)));

function extrairSecoes(body: string): { titulo: string; texto: string }[] {
  return body.split(/^## /m).slice(1).map(parte => {
    const [titulo, ...resto] = parte.split(/\r?\n/);
    return { titulo: titulo.trim(), texto: resto.join('\n') };
  });
}

export function verificar(componentes: ItemVerificavel[]): Achado[] {
  const porSigla = new Map(componentes.map(c => [c.data.sigla, c]));
  const contagem = new Map<string, number>();
  componentes.forEach(c => contagem.set(c.data.sigla, (contagem.get(c.data.sigla) ?? 0) + 1));

  const achados: Achado[] = [];
  const add = (sigla: string, nivel: Nivel, mensagem: string) => achados.push({ sigla, nivel, mensagem });

  for (const c of componentes) {
    const d = c.data;
    const s = d.sigla;
    const body = c.body ?? '';

    if ((contagem.get(s) ?? 0) > 1) add(s, 'erro', 'Sigla duplicada');

    const fm = c.fm ?? {};
    const faltam = VARIAVEIS_OBRIGATORIAS.filter(v => !(v in fm));
    if (faltam.length > 0) add(s, 'erro', `Variáveis ausentes no frontmatter: ${faltam.join(', ')}`);
    const extras = Object.keys(fm).filter(k => !VARIAVEIS_OBRIGATORIAS.includes(k));
    if (extras.length > 0) add(s, 'aviso', `Variáveis não previstas: ${extras.join(', ')}`);
    if (!faltam.includes('presencial') && !faltam.includes('cargaHoraria') && !faltam.includes('ead')) {
      if (Number(fm.presencial) !== Number(fm.cargaHoraria) - Number(fm.ead)) {
        add(s, 'erro', `presencial ${fm.presencial} h ≠ cargaHoraria − ead (${Number(fm.cargaHoraria) - Number(fm.ead)} h)`);
      }
    }
    if (!faltam.includes('totalaulas') && !faltam.includes('presenciais')) {
      if (Number(fm.totalaulas) !== Number(fm.presenciais) * 20) {
        add(s, 'erro', `totalaulas ${fm.totalaulas} ≠ presenciais × 20 (${Number(fm.presenciais) * 20})`);
      }
    }
    if (!faltam.includes('tipo') && !faltam.includes('semestre')) {
      const permitidos = d.semestre === null ? ['Optativo', 'Eletivo'] : ['Obrigatório'];
      if (!permitidos.includes(fm.tipo)) {
        add(s, 'aviso', `tipo "${fm.tipo}" deveria ser ${permitidos.map(p => `"${p}"`).join(' ou ')}`);
      }
    }
    if (d.presenciais * 15 + d.ead !== d.cargaHoraria) {
      add(s, 'erro', `Carga horária ${d.cargaHoraria} h não bate com presenciais (${d.presenciais} × 15 h) + EaD (${d.ead} h)`);
    }
    if (d.aulassemanais * 15 !== d.cargaHoraria) {
      add(s, 'erro', `Aulas semanais (${d.aulassemanais}) × 15 h ≠ carga horária ${d.cargaHoraria} h`);
    }
    if (d.extensao > d.cargaHoraria) add(s, 'erro', 'Extensão maior que a carga horária total');
    if (d.ead > d.cargaHoraria) add(s, 'erro', 'EaD maior que a carga horária total');

    const gruposValidos = Object.keys(grupos);
    const gruposAtribuidos = (c as any).data.grupo || [];
    for (const g of gruposAtribuidos) {
      if (!gruposValidos.includes(g)) {
        add(s, 'erro', `Grupo de conhecimento inválido: "${g}"`);
      }
    }

    const essenciais = d.essenciais ?? [];
    if (essenciais.length === 0) {
      add(s, 'aviso', 'Componente sem conhecimentos essenciais definidos (essenciais)');
    } else {
      const conhecimentosPermitidos = new Set<string>();
      for (const gName of gruposAtribuidos) {
        const infoGrupo = grupos[gName as keyof typeof grupos];
        if (infoGrupo && infoGrupo.conhecimentos) {
          infoGrupo.conhecimentos.forEach(conh => conhecimentosPermitidos.add(conh));
        }
      }
      for (const item of essenciais) {
        if (conhecimentosPermitidos.size > 0 && !conhecimentosPermitidos.has(item)) {
          add(s, 'erro', `Conhecimento essencial "${item}" não reflete as opções válidas do(s) grupo(s) de conhecimento.`);
        }
      }
    }

    for (const pre of d.prerequisitos) {
      const p = porSigla.get(pre);
      if (!p) {
        add(s, 'erro', `Pré-requisito ${pre} não existe`);
      } else if (p.data.semestre !== null && d.semestre !== null && p.data.semestre >= d.semestre) {
        add(s, 'aviso', `Pré-requisito ${pre} está no mesmo semestre ou em um posterior`);
      }
    }

    const secoes = extrairSecoes(body);
    const ordenadas = secoes.map(x => indiceSecao(x.titulo)).filter(i => i >= 0);
    SECOES_OBRIGATORIAS.forEach((obrigatoria, k) => {
      const secao = secoes.find(x => indiceSecao(x.titulo) === k);
      if (!secao) {
        add(s, 'erro', `Seção "${obrigatoria}" ausente`);
        return;
      }
      if (secao.texto.trim() === '') add(s, 'pendencia', `Seção "${obrigatoria}" sem conteúdo`);
    });
    if (ordenadas.some((v, i) => i > 0 && v < ordenadas[i - 1])) {
      add(s, 'aviso', 'Seções fora da ordem do modelo (SBVCOEX)');
    }

    const emConstrucao = secoes.filter(x => x.texto.includes('Em reformulação')).map(x => x.titulo);
    if (emConstrucao.length > 0) add(s, 'pendencia', `Seções em construção: ${emConstrucao.join(', ')}`);
  }

  // Verificação de conhecimentos essenciais dos grupos que não foram definidos em nenhum componente
  const essenciaisDefinidos = new Set<string>();
  componentes.forEach(c => {
    (c.data.essenciais ?? []).forEach(e => essenciaisDefinidos.add(e));
  });

  for (const gInfo of Object.values(grupos)) {
    if (gInfo.conhecimentos) {
      for (const conh of gInfo.conhecimentos) {
        if (!essenciaisDefinidos.has(conh)) {
          achados.push({
            sigla: 'GERAL',
            nivel: 'aviso',
            mensagem: `Conhecimento essencial "${conh}" do grupo "${gInfo.nome}" ainda não foi definido em nenhum componente curricular.`
          });
        }
      }
    }
  }

  return achados;
}
