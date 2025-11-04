const botao = document.getElementById('calcular');
const resultado = document.getElementById('resultado');
const imagemPromocao = document.getElementById('imagemPromocao');
const mensagemPromocao = document.getElementById('mensagemPromocao');

botao.addEventListener('click', (event) => {
  event.preventDefault(); 

  const nome = document.getElementById('item').value.trim();
  const preco = parseFloat(document.getElementById('preco').value);

  const produtoSemDesconto = preco;
  const produtoComDesconto = produtoSemDesconto / 2;
  const valorFinal = (produtoSemDesconto * 2) + produtoComDesconto;

  resultado.textContent = `O preço do produto ${nome} com promoção é R$ ${valorFinal.toFixed(2)}`;

  mensagemPromocao.textContent = `Promoção: Leve 3 ${nome}!`;

  imagemPromocao.src = "bandagem.png";
  imagemPromocao.style.display = "block";
});
