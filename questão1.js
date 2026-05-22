const botao = document.getElementById("carregar");
const lista = document.getElementById("lista-usuarios");

botao.addEventListener("click", () => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(usuarios => {
      lista.innerHTML = "";

      usuarios.forEach(usuario => {
        const item = document.createElement("li");
        item.textContent = `${usuario.name} — ${usuario.email}`;

        lista.appendChild(item);
      });
    })
    .catch(error => {
      console.log("Erro ao carregar usuários:", error);
    });
});