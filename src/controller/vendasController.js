const vendas = require("../../dados/vendas.json");
const calcularJuros = require("../Utils/calcularJuros");

exports.listarVendas = (req, res) => {
    res.json(vendas);
}

exports.calcularComissao = (req, res) => {
    let comissao = {};
    vendas.vendas.forEach(({ vendedor, valor }) => {
        if (!comissao[vendedor]) comissao[vendedor] = 0;
        // < 100 = 0%
        if (valor < 100)  comissao[vendedor] += 0; 
        // >= 100 e < 500 = 1%
        else if (valor >= 100 && valor < 500) comissao[vendedor] += valor * 0.01;
        // >= 500 = 5%
        else comissao[vendedor] += valor * 0.05;
    });
        
    const response = {};
    for (let vendedor in comissao) {
        response[vendedor] = comissao[vendedor].toFixed(2);
    }
    
    res.json(response);
}

exports.calcularJuros = (req, res) => {
    const { valor, dataVencimento } = req.body;
    if (!valor || !dataVencimento) return res.status(400).json({ error: "campos Valor e Data vencimento sao obrigatorio"});
    const response = calcularJuros(valor, dataVencimento);
    res.json(response);
}