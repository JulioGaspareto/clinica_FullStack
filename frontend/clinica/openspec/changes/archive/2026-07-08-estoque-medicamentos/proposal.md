## Why

O sistema da clínica necessita de um controle integrado para estoque de medicamentos para gerenciar quais remédios estão disponíveis, suas marcas, fabricantes e datas de vencimento, otimizando a logística interna e garantindo a segurança ao evitar o uso de itens fora do prazo de validade.

## What Changes

- **Novos Componentes e Rota**:
  - Criação da página/módulo de estoque de medicamentos com rota `/medicamentos`.
  - Adição da opção de menu "Estoque" no `SideMenu` utilizando o ícone `FaPills`.
- **Persistência de Dados**:
  - Adição da coleção `medications` no banco de dados mockado `src/services/db.json` (JSON Server).
- **Funcionalidades da Interface**:
  - **Listagem**: Tabela de medicamentos com exibição de Nome, Marca, Fabricante e Data de Vencimento.
  - **Filtro de busca**: Input para filtrar medicamentos em tempo real por nome, marca ou fabricante.
  - **Cadastro e Edição**: Formulário integrado utilizando o componente `Modal` para cadastrar e editar dados de medicamentos com validações.
  - **Exclusão**: Botão para deletar o medicamento do estoque com confirmação visual e feedback via Toast.

## Capabilities

### New Capabilities
- `medication-stock`: Gerenciamento completo de estoque de medicamentos (listagem, busca, cadastro, edição e exclusão).

### Modified Capabilities
*(Nenhuma capacidade existente será modificada)*

## Impact

- **Visual / Navegação**: Alteração no arquivo `src/components/SideMenu/index.jsx` para inclusão do novo link.
- **Roteamento**: Registro da rota em `src/main.jsx`.
- **Persistência**: Alteração em `src/services/db.json` para suportar a nova coleção.
- **Dependências**: Uso dos pacotes já existentes (`axios`, `react-icons`, `react-toastify`).
