const express = require("express");
const router = express.Router();
const vendasController = require("../controller/vendasController");
const estoqueController = require("../controller/estoqueController");

router.get("/estoque", estoqueController.listarEstoque)
router.post("/estoque/movimentacao/:id", estoqueController.movimentarEstoque)

router.get("/vendas", vendasController.listarVendas)
router.get("/vendas/comissao", vendasController.calcularComissao)
router.post("/vendas/juros", vendasController.calcularJuros)

module.exports = router;