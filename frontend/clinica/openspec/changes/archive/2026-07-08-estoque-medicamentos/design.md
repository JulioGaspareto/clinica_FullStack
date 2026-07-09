## Context

O projeto Clínicas + é um frontend React construído sobre Vite, TailwindCSS (v4) e JSON Server como backend simulado executando em `http://localhost:3000`. O projeto necessita de um novo módulo de estoque de medicamentos que siga o estilo visual atual e integre-se à barra de navegação existente.

## Goals / Non-Goals

**Goals:**
- Criar a coleção `medications` no `db.json` com campos `id`, `name`, `brand`, `manufacturer` e `expirationDate`.
- Registrar a rota `/medicamentos` no React Router.
- Adicionar o item "Estoque" no menu lateral (`SideMenu`).
- Desenvolver a listagem de medicamentos com pesquisa em tempo real por nome, marca ou fabricante.
- Implementar formulário reutilizável para criação e edição de medicamentos.
- Utilizar o componente `Modal` para abrigar o formulário, proporcionando uma experiência de cadastro/edição na mesma tela da listagem.
- Adicionar botão de exclusão que apaga o registro do banco de dados e exibe notificação via `react-toastify`.

**Non-Goals:**
- Criar regras complexas de controle de lote, quantidade de comprimidos/miligramas, alertas automáticos por e-mail de vencimento ou níveis mínimos de estoque (não especificados no escopo atual).

## Decisions

- **Decisão 1: Formulário em Modal vs. Rota Separada**
  - **Escolha**: Usar o componente `Modal` existente em `src/components/Modal/index.jsx`.
  - **Justificativa**: A listagem e edição de medicamentos envolvem poucas informações (apenas 4 campos). Fazer isso via Modal economiza código de roteamento, mantém o usuário na mesma página e segue um padrão de UX moderno.
- **Decisão 2: Formato de Data do Vencimento**
  - **Escolha**: Utilizar o formato padrão HTML5 `YYYY-MM-DD` retornado pelo `<input type="date">`.
  - **Justificativa**: Evita a necessidade de manipulação complexa de strings de datas (como DD/MM/YYYY) para validações e comparações básicas, alinhando-se com os padrões mais recentes do banco de dados do projeto.

## Risks / Trade-offs

- **[Risco] Inconsistência de formato de data no `db.json`** -> Alguns registros legados de paciente no `db.json` usam datas como `15/01/2027` em formato string.
- **[Mitigação]** Para medicamentos, manteremos estritamente o formato `YYYY-MM-DD` nativo do navegador para facilitar validações de validade se no futuro forem necessárias.
- **[Risco] Navegação direta para edição** -> Se o usuário atualizar a página durante a edição, ele perderá o estado atual no modal.
- **[Mitigação]** Como a página carrega instantaneamente do JSON Server local, abrir o modal de edição clicando no item da listagem é um fluxo rápido e direto.
