## 1. Banco de Dados e Roteamento

- [x] 1.1 Adicionar a chave `"medications"` com dados mockados iniciais no arquivo `src/services/db.json`.
- [x] 1.2 Importar a nova página de medicamentos e registrar a rota `/medicamentos` no arquivo `src/main.jsx`.
- [x] 1.3 Adicionar o link de navegação para `/medicamentos` com o rótulo "Medicamentos" e o ícone `FaPills` no componente `src/components/SideMenu/index.jsx`.

## 2. Componente de Estoque e Listagem

- [x] 2.1 Criar a página `MedicationStock` (podendo ser colocada em `src/pages/MedicationStock/index.jsx`) com a listagem dos medicamentos obtidos via Axios GET.
- [x] 2.2 Adicionar um campo de busca inteligente (filtro por Nome, Marca ou Fabricante em tempo real).
- [x] 2.3 Exibir os dados em formato de lista ou tabela utilizando classes TailwindCSS para manter o estilo visual existente.

## 3. Cadastro e Edição de Medicamentos

- [x] 3.1 Criar o componente de formulário de medicamentos `MedicationForm` com validações básicas de campos obrigatórios.
- [x] 3.2 Implementar a criação de novos medicamentos usando o componente `Modal` e requisição POST para o JSON Server.
- [x] 3.3 Implementar a edição de medicamentos passando o item atual para o formulário no `Modal` e executando requisição PUT para o JSON Server.

## 4. Exclusão e Notificações

- [x] 4.1 Implementar a ação de exclusão de medicamentos através de requisição DELETE para o JSON Server.
- [x] 4.2 Integrar notificações de Toast com `react-toastify` para sucesso ou erro em todas as ações de escrita (cadastro, edição e exclusão).
