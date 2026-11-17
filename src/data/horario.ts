export const DIAS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'] as const;
export const AULAS = [1, 2, 3, 4, 5] as const;

export type Celula = string | null;
export type Grade = Celula[][];

export interface ComponenteHorario {
  sigla: string;
  presenciais: number;
}

export interface ResultadoHorario {
  grade: Grade;
  naoAlocados: string[];
}

// Índices base 0 das aulas dentro do dia. O intervalo fica entre as aulas 2 e 3.
const inicios: Record<number, number[]> = {
  1: [0, 1, 2, 3, 4],
  2: [0, 2, 3, 1],
  3: [2],
  4: [0, 1],
  5: [0],
};

const LIMITE_BUSCA = 200000;

function gerador(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function decomposicoes(total: number, comUnitarias: boolean): number[][] {
  const partes = comUnitarias ? [5, 4, 3, 2, 1] : [5, 4, 3, 2];
  const resultado: number[][] = [];

  const montar = (resto: number, atual: number[], maximo: number) => {
    if (resto === 0) {
      resultado.push([...atual]);
      return;
    }
    for (const p of partes) {
      if (p <= maximo && p <= resto) {
        atual.push(p);
        montar(resto - p, atual, p);
        atual.pop();
      }
    }
  };
  montar(total, [], 5);

  const custo = (d: number[]) => [
    d.filter(x => x === 1).length,
    d.filter(x => x >= 4).length,
    d.filter(x => x === 3).length,
    d.length,
  ];
  return resultado.sort((a, b) => {
    const ca = custo(a);
    const cb = custo(b);
    for (let i = 0; i < ca.length; i++) if (ca[i] !== cb[i]) return ca[i] - cb[i];
    return 0;
  });
}

// seed 0 gera sempre a mesma distribuição; qualquer outro valor embaralha a ordem de alocação e dos dias.
export function distribuir(componentes: ComponenteHorario[], seed = 0): ResultadoHorario {
  const rng = seed ? gerador(seed) : null;
  const grade: Grade = DIAS.map(() => AULAS.map(() => null));
  const pesosDias = DIAS.map(() => (rng ? rng() : 0));

  const embaralhar = <T,>(lista: T[]): T[] => {
    if (!rng) return lista;
    const r = [...lista];
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };

  const itens = embaralhar(componentes.filter(c => c.presenciais > 0)).sort(
    (a, b) => b.presenciais - a.presenciais || (rng ? 0 : a.sigla.localeCompare(b.sigla)),
  );
  const carga = (d: number) => grade[d].filter(c => c !== null).length;
  const limpar = (sigla: string) => grade.forEach(dia => dia.forEach((c, i) => { if (c === sigla) dia[i] = null; }));
  let buscas = 0;

  function posicionar(sigla: string, blocos: number[], k: number, dias: Set<number>): boolean {
    if (k === blocos.length) return true;
    const tamanho = blocos[k];
    const ordem = DIAS.map((_, d) => d)
      .filter(d => !dias.has(d))
      .sort((a, b) => carga(a) - carga(b) || (rng ? pesosDias[a] - pesosDias[b] : a - b));

    for (const d of ordem) {
      const starts = inicios[tamanho].filter(i => grade[d].slice(i, i + tamanho).every(c => c === null));
      for (const inicio of starts) {
        for (let j = 0; j < tamanho; j++) grade[d][inicio + j] = sigla;
        dias.add(d);
        if (posicionar(sigla, blocos, k + 1, dias)) return true;
        dias.delete(d);
        for (let j = 0; j < tamanho; j++) grade[d][inicio + j] = null;
      }
    }
    return false;
  }

  function alocar(i: number, comUnitarias: boolean): boolean {
    if (i === itens.length) return true;
    const { sigla, presenciais } = itens[i];
    for (const blocos of decomposicoes(presenciais, comUnitarias)) {
      if (++buscas > LIMITE_BUSCA) return false;
      if (posicionar(sigla, blocos, 0, new Set()) && alocar(i + 1, comUnitarias)) return true;
      limpar(sigla);
    }
    return false;
  }

  if (alocar(0, false)) return { grade, naoAlocados: [] };

  grade.forEach(dia => dia.fill(null));
  buscas = 0;
  if (alocar(0, true)) return { grade, naoAlocados: [] };

  grade.forEach(dia => dia.fill(null));
  const naoAlocados: string[] = [];
  for (const { sigla, presenciais } of itens) {
    const ok = decomposicoes(presenciais, true).some(blocos => posicionar(sigla, blocos, 0, new Set()));
    if (!ok) naoAlocados.push(sigla);
  }
  return { grade, naoAlocados };
}
