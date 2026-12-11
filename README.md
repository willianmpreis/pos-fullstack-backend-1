[⬅ Voltar ao índice da disciplina](https://github.com/willianmpreis/pos-fullstack-backend-1/tree/main)

# Pós-Graduação em Desenvolvimento Full Stack — Desenvolvimento Backend I

Repositório destinado ao versionamento das atividades, exercícios práticos e avaliações desenvolvidos durante a disciplina de **Desenvolvimento Backend I**.

---

## Gerenciador de Notas de Texto

> **Nota de escopo:** A estrutura, a arquitetura de arquivos e os recursos tecnológicos empregados neste projeto foram desenvolvidos em conformidade as práticas apresentadas nas aulas da disciplina.

---

## 🚀 Tecnologias e Ferramentas Utilizadas

O projeto foi construído utilizando exclusivamente a stack obrigatória da disciplina:
* Node.js
* Express & Express Generator
* Handlebars (para renderização de views no servidor)
* Bootstrap (versão offline incorporada para estilização e componentes visuais)

---

## 🛠️ Funcionalidades Implementadas

* **Catálogo em Memória:** Armazenamento estruturado em módulos utilizando objetos JavaScript assíncronos.
* **CRUD Completo:** Cadastro, consulta, edição e exclusão protegida por janela modal do Bootstrap.
* **Em construção:** Em breve.

---

## ⚙️ Como Executar o Projeto Localmente

Siga os passos abaixo para rodar a aplicação na sua máquina:

### 1. Pré-requisitos
* Ter o [Node.js](https://nodejs.org/) instalado.
* Ter o **Express Generator** instalado (`npm install -g express-generator`).

### 2. Passos para execução
```bash
# 1. Clone o repositório e acesse a pasta do projeto
git clone [https://github.com/willianmpreis/pos-fullstack-backend-1.git](https://github.com/willianmpreis/pos-fullstack-backend-1.git)
cd pos-fullstack-backend-1

# 2. Mude para a branch do projeto
git checkout banco_dados

# 3. Criar o arquivo 
.env

# 4. Configurar o banco Mysql em 
model\server.js

# 5. Executar modelo de dados
node .\model\modelo.js

# 6. Instale as dependências
npm install

# 7. Inicie a aplicação
npm start