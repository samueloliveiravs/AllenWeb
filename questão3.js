const botaoAdicionar = document.getElementById("adicionar");
const inputTarefa = document.getElementById("nova-tarefa");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

botaoAdicionar.addEventListener("click", () => {
  const texto = inputTarefa.value;

  if (texto !== "") {
    const item = document.createElement("li");
    item.textContent = texto;

    lista.appendChild(item);

    inputTarefa.value = "";

    contador.textContent = lista.children.length;
  }
});