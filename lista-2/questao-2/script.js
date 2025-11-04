const botao = document.getElementById('calcular');
const resultado = document.getElementById('resultado');

botao.addEventListener('click', (event) => {
    event.preventDefault(); 

    const valorPorIntervalo = parseFloat(document.getElementById('valorPorIntervalo').value)
    const tempoDeUso = parseFloat(document.getElementById('valorPorMinuto').value);

    const intervalo = Math.ceil(tempoDeUso/15)
    const valorFinal = intervalo * valorPorIntervalo
    resultado.textContent = `O valor total é R$ ${valorFinal.toFixed(2)}`;
})
