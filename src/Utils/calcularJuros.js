const calcularJuros = (valor, dataVencidade) => {
    const hoje = new Date();
    const dataVencimento = new Date(dataVencidade);
    const diffMs = hoje - dataVencimento;
    const diasAtraso = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    

    const juros = valor * 2.5 * diasAtraso; 
    const total = valor + juros;

    return {
        diasAtraso,
        juros: juros.toFixed(2),
        total: total.toFixed(2)
    }
}


module.exports = calcularJuros;