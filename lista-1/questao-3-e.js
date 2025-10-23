function calcular(quantidade, valor, desconto = 0){
    const valorBruto = valor * quantidade

    const valorDesconto = valorBruto * (desconto / 100)

    const valorFinal = valorBruto - valorDesconto
    return valorFinal    
}

console.log(calcular(1, 10, 5))