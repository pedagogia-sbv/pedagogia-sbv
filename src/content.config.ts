import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

import { grupos as mapaGrupos } from './data/grupos';

const gruposConhecimento = [
  'Algoritmos e Programação',
  'Desenvolvimento para Web',
  'Desenvolvimento para Dispositivos Móveis',
  'Banco de Dados',
  'Análise e Projeto de Sistemas de Software',
  'Infraestrutura de Sistemas para Internet',
  'Matemática',
  'Gestão, Empreendedorismo e Inovação',
  'Comunicação e Sociedade',
  'Temas Transversais',
] as const;

const componentesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/componentes' }),
  schema: z.object({
    title: z.string().optional(),
    sigla: z.string(),
    nome: z.string(),
    semestre: z.number().int().min(1).max(5).nullable(),
    tipo: z.enum(['Obrigatório', 'Optativo', 'Eletivo']).optional(),
    grupo: z.preprocess((val) => {
      if (typeof val === 'string') return [val];
      if (Array.isArray(val)) return val;
      return [];
    }, z.array(z.string())),
    extensao: z.number().min(0),
    ead: z.number().min(0).default(0),
    cargaHoraria: z.number().min(0),
    aulassemanais: z.number().min(0).default(0),
    presenciais: z.number().min(0).default(0),
    prerequisitos: z.array(z.string()).default([]),
    essenciais: z.preprocess((val) => {
      if (typeof val === 'string') return [val];
      if (Array.isArray(val)) return val;
      return [];
    }, z.array(z.string())).default([]),
  }),
});

export const collections = {
  'componentes': componentesCollection,
};
