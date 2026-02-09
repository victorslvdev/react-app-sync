# React App Sync

> Aplicação front-end em React + TypeScript usando Vite, Tailwind e GraphQL.

## Visão geral

Este repositório contém um pequeno app React (Vite + TypeScript) que consome uma API GraphQL. A estrutura principal está em `src/` com componentes, hooks e rotas.

Stacks principais
- React
- TypeScript
- Vite
- Tailwind CSS
- GraphQL (client custom em `src/graphql`)
- TanStack Router (`@tanstack/react-router`) para roteamento baseado em arquivos
- React Query / TanStack Query (`@tanstack/react-query`) para estado assíncrono

## Pré-requisitos

- Node.js 18+ (recomendado)
- npm ou yarn
- (Opcional) VS Code com extensão Remote - Containers ou Dev Containers CLI

## Abrir com Devcontainer

Se você usa VS Code e quer rodar dentro do devcontainer:

1. Abra o repositório no VS Code.
2. Use o comando da paleta `Remote-Containers: Open Folder in Container`.

Quando o container estiver pronto você terá um ambiente consistente com as dependências do projeto.

## Instalar dependências e rodar em modo de desenvolvimento

No terminal (dentro do devcontainer ou localmente):

```bash
npm install
npm run dev
```

O servidor de desenvolvimento (Vite) ficará disponível normalmente em `http://localhost:5173` (ou porta indicada no terminal).

## Estrutura importante

- `src/main.tsx` - entrada da aplicação
- `src/app.tsx` - configuração de rotas/layout
- `src/components` - componentes UI e específicos do app
- `src/graphql` - cliente GraphQL e operações
- `src/routes` - rotas do app

## Roteamento e estado assíncrono

Este projeto recomenda as bibliotecas TanStack para roteamento e gerenciamento de estado assíncrono:

- **TanStack Router**: roteamento focado em data-driven routing e integração com loaders/rehydration. Veja `src/routes` como exemplo de organização por rotas e sub-rotas.
- **React Query (TanStack Query)**: gerenciamento de cache e sincronização de dados assíncronos (requests GraphQL/REST) com revalidação, cache e mutações.