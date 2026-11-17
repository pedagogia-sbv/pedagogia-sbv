## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)


## 1. Estrutura e Hidratação (Astro & Ilhas)

- **Padrão de Componentes:** 
  - Utilize componentes `.astro` puramente para estrutura estática, marcação HTML e layout.
  - Utilize componentes de frameworks de UI (ex: **React** via `@astrojs/react`) exclusivamente para partes interativas (formulários dinâmicos, mapas, gráficos).
- **Diretivas de Hidratação:**
  - Evite carregar JavaScript desnecessário no cliente. Prefira `client:load` apenas para componentes críticos acima da dobra ou `client:idle` / `client:visible` para componentes abaixo da dobra.
  - Para componentes que dependem estritamente do objeto `window` (como bibliotecas de mapas), utilize `client:only="react"`.

---

## 2. Validação de Dados (Zod)

- **Centralização:** Todos os schemas de validação devem residir em `src/schemas/`.
- **Validação Compartilhada:** O mesmo schema Zod deve ser utilizado tanto no backend (endpoints de API em `src/pages/api/*.ts`) quanto no frontend (validação de formulários).

### Exemplo de Schema (`src/schemas/validation.ts`):
```typescript
import { z } from 'zod';

export const pontoInteresseSchema = z.object({
  nome: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
  descricao: z.string().optional(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  categoriaId: z.string().uuid("ID de categoria inválido"),
});

export type PontoInteresseInput = z.infer<typeof pontoInteresseSchema>;
```

---

## 3. Integração de Mapas em Ambiente SSR

Como o Astro utiliza Server-Side Rendering (SSR) por padrão, bibliotecas de mapas tradicionais (que acessam `window` ou `document` globalmente) **vão falhar** se importadas diretamente em arquivos `.astro`.

### Regras para Mapas:
1. **Isolamento:** O mapa deve ser um componente isolado em React (ex: `src/components/MapClient.jsx`).
2. **Carregamento Dinâmico no Astro:**
```astro
---
// src/pages/mapa.astro
import Layout from '../layouts/Layout.astro';
import MapClient from '../components/MapClient.jsx';
---
<Layout title="Mapa Interativo">
  <main class="p-4">
    <h1 class="text-2xl font-bold mb-4">Mapa de Registros</h1>
    <!-- client:only garante que o Leaflet/Mapbox execute apenas no browser -->
    <MapClient client:only="react" />
  </main>
</Layout>
```

---

## 4. Modelagem de Relacionamentos

- **Definição de Entidades:** Quando utilizar bancos de dados relacionais (PostgreSQL, SQLite via Drizzle/Prisma), mapeie claramente as chaves estrangeiras.
- **Relacionamento 1:N (Ex: Categoria -> Pontos de Interesse):**
  - Uma categoria possui vários pontos de interesse.
  - Garanta índices nas colunas de chave estrangeira (`categoriaId`) para otimização de consultas geográficas ou relacionais.
- **Respostas de API:**
  - Ao retornar dados com relacionamentos em endpoints Astro (`src/pages/api/pontos.ts`), valide a carga útil de entrada com Zod e serialize a resposta em JSON limpo com códigos de status HTTP corretos (`201 Created`, `400 Bad Request`, etc.).
