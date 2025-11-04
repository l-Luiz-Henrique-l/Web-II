const botao = document.getElementById('calcular');
const resultado = document.getElementById('resultado');

botao.addEventListener('click', (event) => {
    event.preventDefault(); 

    const nome = document.getElementById('medicamento').value.trim();
    const preco = parseFloat(document.getElementById('preco').value);

    const produtoSemDesconto = preco
    const produtoComDesconto = produtoSemDesconto * 2
    if (produtoComDesconto > produtoSemDesconto){
    const valorFinal = Math.trunc(produtoSemDesconto)
    resultado.textContent = "O preço do medicamento " + nome + " com desconto é R$ " + valorFinal;
    } else{
        resultado.textContent = "O preço do medicamento " + nome + " é " + "R$ 2,79"
    }
})
