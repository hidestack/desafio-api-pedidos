
# 🚀 Desafio API de Pedidos

Esta é uma API REST desenvolvida em Node.js para o gerenciamento de pedidos, utilizando MongoDB como banco de dados. O projeto foi construído focado em escalabilidade, organização de código e facilidade de teste para o processo avaliativo.

## 🛠️ Tecnologias Utilizadas

* **Node.js** - Ambiente de execução
* **Express** - Framework web
* **Mongoose** - Modelagem de dados e conexão com MongoDB
* **Dotenv** - Gerenciamento de variáveis de ambiente
* **MongoDB Atlas** - Banco de dados em nuvem

## 📋 Pré-requisitos

Antes de começar, você vai precisar ter instalado:
* [Node.js](https://nodejs.org/) (versão 18 ou superior)
* [Git](https://git-scm.com/)

## 🔧 Instalação e Configuração

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/hidestack/desafio-api-pedidos.git](https://github.com/hidestack/desafio-api-pedidos.git)
   cd desafio-api-pedidos



2. **Instale as dependências:**
   
```bash
npm install

```


3. **Configure as variáveis de ambiente:**
* Renomeie o arquivo `.env.example` para `.env`.
* Preencha a `MONGO_URI` com suas credenciais do MongoDB Atlas.
* *Nota: Caso tenha restrições de firewall na porta 27017, a API também suporta conexões locais ou via MongoDB Memory Server para fins de teste.*


4. **Inicie o servidor:**
```bash
npm start

```


O servidor estará rodando em: `http://localhost:3000`

## 🚀 Como Testar (Endpoints)

A API possui os seguintes endpoints principais:

| Método | Endpoint | Descrição |
| --- | --- | --- |
| **POST** | `/orders` | Cria um novo pedido |
| **GET** | `/orders` | Lista todos os pedidos |
| **GET** | `/orders/:id` | Busca um pedido específico |

> **Dica:** Utilize o **Thunder Client** (VS Code) ou **Postman** para enviar as requisições. No corpo (body) do POST, envie um JSON seguindo o modelo de `Order`.

## 📂 Estrutura do Projeto

```text
├── src/
│   ├── config/      # Configurações de banco de dados
│   ├── controllers/ # Lógica de negócio e respostas das rotas
│   ├── models/      # Esquemas do Mongoose (Data Models)
│   └── routes/      # Definição dos endpoints
├── .env.example     # Exemplo de configuração de ambiente
├── server.js        # Ponto de entrada da aplicação
└── package.json     # Gerenciamento de dependências

```

---

Desenvolvido por **Thiago** como parte de um desafio técnico.

