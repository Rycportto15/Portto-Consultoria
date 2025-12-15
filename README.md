# Portto-Consultoria

SPA inicial para gestão de análises ergonômicas e de riscos conforme o prompt técnico. Inclui:

- Layout com navegação lateral e páginas de Início, Cadastros, Avaliação Ergonômica, Avaliação de Riscos e Metodologias.
- Catálogo exemplo de riscos, cadastro de clientes/colaboradores com persistência em `localStorage` via Zustand.
- Geração rápida de avaliações por domínio e marcação de riscos presentes.

## Executar localmente

1. Instale dependências (é necessário Node 18+):

   ```bash
   npm install
   ```

2. Inicie em modo desenvolvimento:

   ```bash
   npm run dev
   ```

   O Vite abrirá em `http://localhost:5173`. Para testar em outra máquina ou VM, rode `npm run dev -- --host`.

3. Build de produção:

   ```bash
   npm run build
   npm run preview
   ```

   O build gerará os arquivos estáticos em `dist/`. Se quiser servir sem o `vite preview`, pode usar:

   ```bash
   cd dist
   python -m http.server 4173
   ```

   Depois acesse `http://localhost:4173`.

## Estrutura principal

- `src/state/useStore.ts`: estado global com persistência em `localStorage` e seeds de exemplo.
- `src/views/*`: páginas principais (Cadastros, Avaliações, Metodologias, Início).
- `src/data/catalogs.ts`: catálogo de riscos e dados iniciais.

A aplicação é totalmente client-side e pode ser servida como arquivos estáticos após o build.
