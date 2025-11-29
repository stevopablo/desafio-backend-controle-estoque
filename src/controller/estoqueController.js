const estoque = require("../../dados/estoque.json");

exports.listarEstoque = (req, res) => {
    res.json(estoque);
}

exports.movimentarEstoque = (req, res) => {
    const { id } = req.params;
    const { tipo, quantidade } = req.body;
    Number(quantidade);         
    
    let ListaEstoque = estoque.estoque;
    const produto = ListaEstoque.find(item => {
        if (item.codigoProduto === parseInt(id)) return item;
    })

    if (!produto) {
        res.status(404).send("Produto não encontrado no estoque");
    }    
    if (tipo.trim().toLowerCase() !== "entrada" && tipo.trim().toLowerCase() !== "saida") {
        res.send("tipo de movimentacao invalida");
        return;

    }
    if (isNaN(quantidade) || quantidade <= 0) {
        res.send("quantidade tem que ser maior que zero");
        return;
    } else if (tipo === "saida" && quantidade > produto.estoque) {
        res.send("quantidade maior do que o estoque ");
        return;
    }

    if (tipo === "entrada") {
        produto.estoque += quantidade;
    } else {
        produto.estoque -= quantidade;
    }

    const movimentacao = {
        id: new Date().getMilliseconds() * 300,
        tipo: tipo,
        quantidade: quantidade,
        estoqueAtual: produto.estoque
    }

    res.status(200).json({
        message: 'movimentacao feita com sucesso',
        produto: produto,
        movimentacao: movimentacao,
        estoqueAtual: ListaEstoque

    })
};