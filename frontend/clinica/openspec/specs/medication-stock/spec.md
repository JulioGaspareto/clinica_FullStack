# medication-stock Specification

## Purpose
TBD - created by archiving change estoque-medicamentos. Update Purpose after archive.
## Requirements
### Requirement: Listagem de Medicamentos
O sistema deve (SHALL) apresentar uma listagem de todos os medicamentos cadastrados na coleção `medications` obtidos do JSON Server.

#### Scenario: Visualização da listagem
- **WHEN** o usuário acessa a rota `/medicamentos`
- **THEN** o sistema exibe uma tabela ou lista contendo os campos: Nome, Marca, Fabricante e Data de Vencimento de cada medicamento cadastrado

### Requirement: Busca de Medicamentos
O sistema deve (SHALL) filtrar a listagem de medicamentos em tempo real de acordo com o termo inserido no campo de busca.

#### Scenario: Busca por termo
- **WHEN** o usuário digita um termo de busca correspondente ao Nome, Marca ou Fabricante de um medicamento
- **THEN** o sistema exibe na listagem apenas os medicamentos correspondentes ao termo buscado

### Requirement: Cadastro de Medicamentos
O sistema deve (SHALL) permitir o cadastro de novos medicamentos através de um formulário contendo os campos obrigatórios: Nome, Marca, Fabricante e Data de Vencimento, persistindo os dados no JSON Server.

#### Scenario: Cadastro com sucesso
- **WHEN** o usuário preenche todos os campos obrigatórios no formulário e clica no botão de salvar
- **THEN** o sistema envia uma requisição POST com os dados para o endpoint `/medications` do JSON Server, atualiza a listagem de medicamentos, fecha o formulário/modal e apresenta uma notificação de sucesso

### Requirement: Edição de Medicamentos
O sistema deve (SHALL) permitir a alteração das informações de um medicamento existente, exibindo os dados atuais no formulário de edição e atualizando-os no JSON Server ao salvar.

#### Scenario: Edição com sucesso
- **WHEN** o usuário altera os campos de um medicamento no formulário e clica em salvar
- **THEN** o sistema envia uma requisição PUT para o endpoint `/medications/:id` do JSON Server, atualiza a listagem com os novos dados, fecha o formulário/modal e exibe uma notificação de sucesso

### Requirement: Exclusão de Medicamentos
O sistema deve (SHALL) permitir a remoção definitiva de um medicamento do estoque.

#### Scenario: Exclusão com sucesso
- **WHEN** o usuário clica no botão de exclusão de um medicamento e confirma a operação
- **THEN** o sistema envia uma requisição DELETE para o endpoint `/medications/:id` do JSON Server, remove o medicamento da listagem e apresenta uma notificação de sucesso

