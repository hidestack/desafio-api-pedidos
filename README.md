# Desafio Backend - API de Gerenciamento de Pedidos
Esta é uma API desenvolvida em Node.js para gerenciamento de pedidos. O sistema gerencia pedidos de venda, realizando a transformação de dados entre o payload de entrada (em Português) e o armazenamento no banco de dados (em Inglês).

## 🚀 Tecnologias Utilizadas
- Node.js & Express
- MongoDB Atlas (Mongoose)
- Dotenv (Variáveis de ambiente)
- Nodemon (Desenvolvimento)

## 🛠️ Como Rodar o Projeto
1. Basta clonar o repositório.
2. Execute `npm install`.
3. Configure o arquivo `.env` com sua `MONGO_URI`.
4. Use `npm run dev` para iniciar o servidor.

## 📌 Diferenciais Implementados
- Mapeamento automático de campos (Ex: `numeroPedido` -> `orderId`).
- CRUD completo (Listagem, Atualização e Exclusão incluídos).
- Tratamento de erros robusto e Status HTTP adequados.
