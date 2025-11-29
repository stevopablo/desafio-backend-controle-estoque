## Desafio - Sistema de Estoque e Vendas
🚀 **Tecnologias Utilizadas**

- Node.js
- Express.js
- Nodemon
- JavaScript


⚙️ Como rodar o projeto

> -  Instalar dependencias
```language
npm install
```


> - Rodar o projeto
```language
npm start
```


📌 **Rotas da API**
🔹 Listar estoque

- GET /api/v1/estoque

🔹 Movimentar estoque (entrada ou saída)

POST /api/v1/estoque/movimentacao/:id

🔹 Listar vendas

- GET /api/v1/vendas

🔹 Calcular comissão por vendedor

- GET /api/v1/vendas/comissao

Retorna a comissão total por vendedor, baseada no valor de cada venda.

🔹 Calcular juros por atraso

- POST /api/v1/vendas/juros