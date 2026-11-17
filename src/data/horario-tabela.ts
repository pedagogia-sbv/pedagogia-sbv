import { AULAS, DIAS, type Grade } from './horario';

export function tabelaHtml(grade: Grade, badges: Record<string, string>, naoAlocados: string[]): string {
  const cabecalho = `<tr class="text-slate-500"><th class="w-16 pb-2 text-left font-semibold">Aula</th>${DIAS.map(
    dia => `<th class="pb-2 text-center font-semibold">${dia}</th>`,
  ).join('')}</tr>`;

  const linhas = AULAS.map((aula, i) => {
    const intervalo = i === 2
      ? `<tr class="bg-slate-800/40"><td colspan="${DIAS.length + 1}" class="py-1 text-center text-[10px] uppercase tracking-widest text-slate-600">Intervalo</td></tr>`
      : '';
    const celulas = DIAS.map((_, d) => {
      const sigla = grade[d][i];
      return sigla
        ? `<td class="p-1"><span class="block rounded-md px-1 py-1 text-center font-mono ring-1 ${badges[sigla] ?? ''}">${sigla}</span></td>`
        : `<td class="p-1"><span class="block py-1 text-center text-slate-700">–</span></td>`;
    }).join('');
    return `${intervalo}<tr class="border-t border-slate-800"><td class="py-1.5 pr-2 font-medium text-slate-300">${aula}ª aula</td>${celulas}</tr>`;
  }).join('');

  const aviso = naoAlocados.length > 0
    ? `<p class="mt-3 text-xs text-amber-300">Não alocadas: ${naoAlocados.join(', ')}</p>`
    : '';

  return `<table class="w-full table-fixed text-xs"><thead>${cabecalho}</thead><tbody>${linhas}</tbody></table>${aviso}`;
}
