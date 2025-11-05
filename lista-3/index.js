const form = document.getElementById("formTarefa");
const campoEntrada = document.getElementById("campoEntrada");
const listaTarefas = document.getElementById("listaTarefas");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = campoEntrada.value.trim();

  if (texto === "") return;

  const li = document.createElement("li");
  li.textContent = texto;

  const btnRemover = document.createElement("button");
  btnRemover.textContent = "✖";
  btnRemover.title = "Remover tarefa";
  btnRemover.classList.add("btn-remover");

  li.appendChild(btnRemover);
  listaTarefas.appendChild(li);

  campoEntrada.value = "";

  btnRemover.addEventListener("click", () => {
    li.remove();
  });
});
