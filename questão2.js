const formulario = document.getElementById("cadastro");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  if (nome.length < 3) {
    mensagem.textContent = "O nome deve ter no mínimo 3 caracteres.";
    mensagem.style.color = "red";
    return;
  }

  if (!email.includes("@")) {
    mensagem.textContent = "O e-mail deve conter @.";
    mensagem.style.color = "red";
    return;
  }

  if (senha.length < 6) {
    mensagem.textContent = "A senha deve ter no mínimo 6 caracteres.";
    mensagem.style.color = "red";
    return;
  }

  mensagem.textContent = "Cadastro realizado com sucesso!";
  mensagem.style.color = "green";
});