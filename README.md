[⬅ Voltar ao índice da disciplina](https://github.com/willianmpreis/pos-fullstack-backend-1/tree/main)

# Pós-Graduação em Desenvolvimento Full Stack — Desenvolvimento Backend I

Repositório destinado ao versionamento das atividades, exercícios práticos e avaliações desenvolvidos durante a disciplina de **Desenvolvimento Backend I**.

---

## Avaliação 02 — Reservas de Equipamentos de um Centro de Atividades

> **Nota de escopo:** A estrutura, a arquitetura de arquivos e os recursos tecnológicos empregados neste projeto foram desenvolvidos em estrita conformidade com as especificações exigidas pelo documento oficial da avaliação e seguindo as melhores práticas apresentadas nas aulas da disciplina.

A aplicação combina dois bancos de dados: um **relacional** (MySQL), que garante a consistência (ACID) dos dados de participantes, espaços e reservas, e um **não relacional** (MongoDB), que oferece desempenho e flexibilidade para os dados dos equipamentos.

---

## 🚀 Tecnologias e Ferramentas Utilizadas

O projeto foi construído utilizando exclusivamente a stack obrigatória da disciplina:
* Node.js
* Express & Express Generator
* Handlebars (para renderização de views no servidor)
* Bootstrap (versão offline incorporada para estilização e componentes visuais)
* Sequelize + MySQL (banco de dados relacional)
* Mongoose + MongoDB (banco de dados não relacional)

---

## 🗄️ Modelos de Dados

**Relacional (Sequelize):**
* **Participante:** nome, email (único) e telefone.
* **Espaco:** nome, localização e capacidade de pessoas.
* **Reserva:** data de uso, período (`MANHA`, `TARDE`, `NOITE`), quantidade, status (padrão `PENDENTE`) e o `_id` do equipamento no MongoDB.
* **Relacionamentos:** Participante 1:N Reserva (`participante_id`) e Espaco 1:N Reserva (`espaco_id`).

**Não relacional (Mongoose):**
* **Equipamento:** nome (com índice de texto), categoria (`AUDIO`, `VIDEO`, `INFORMATICA`), quantidade disponível (mínimo 0) e detalhes em campo misto, permitindo características diferentes para cada tipo de equipamento.

---

## 🛠️ Funcionalidades Implementadas

* **Povoamento dos Bancos de Dados:** Inserção, pelo menu, de 3 participantes, 3 espaços, 10 equipamentos e 3 reservas de exemplo (uma para cada status).
* **Tela Principal:** Cards Bootstrap com nome, categoria e quantidade disponível dos equipamentos, ordenados por nome e limitados a 6.
* **Pesquisa por Nome:** Busca no menu utilizando o índice de texto do MongoDB, exibindo o termo pesquisado no título da página.
* **Detalhes de Equipamento:** Exibição de todos os dados do equipamento, incluindo cada par de chave e valor dos detalhes.
* **Alteração de Quantidade Disponível:** Atualização exclusiva do campo `quantidade_disponivel` no MongoDB.
* **Realização de Reserva:** Formulário com data de uso, período, quantidade e espaço, associando a reserva a um participante previamente cadastrado, com tela de confirmação. Equipamentos sem quantidade disponível são informados como indisponíveis.
* **Dashboard de Equipamentos:** Totais por faixa de disponibilidade (indisponíveis, baixa disponibilidade e 3 ou mais) e por categoria, obtidos por consultas ao banco de dados.
* **Gerenciamento de Reservas:** Listagem das reservas da mais recente para a mais antiga, alteração de status (`PENDENTE`, `CONFIRMADA`, `CANCELADA`) e quantidade de reservas por espaço, incluindo espaços sem reservas.

---

## ⚙️ Como Executar o Projeto Localmente

Siga os passos abaixo para rodar a aplicação na sua máquina:

### 1. Pré-requisitos
* Ter o [Node.js](https://nodejs.org/) instalado.
* Ter o **Express Generator** instalado (`npm install -g express-generator`).
* Ter o [MySQL](https://www.mysql.com/) em execução, com o schema `reservas_equipamentos` criado e o usuário `fullstack` (senha `senha_fullstack`) com acesso a ele.
* Ter o [MongoDB](https://www.mongodb.com/) em execução localmente (o banco `reservas_equipamentos` é criado automaticamente).

### 2. Passos para execução
```bash
# 1. Clone o repositório e acesse a pasta do projeto
git clone https://github.com/willianmpreis/pos-fullstack-backend-1.git
cd pos-fullstack-backend-1

# 2. Mude para a branch da Avaliação 02
git checkout avaliacao-02

# 3. Instale as dependências
npm install

# 4. Inicie a aplicação
npm start
```

### 3. Primeiro acesso
Acesse `http://localhost:3000` e utilize a opção **Povoamento** do menu para inserir os dados de exemplo. O povoamento deve ser executado uma única vez, com os bancos inicialmente vazios.
