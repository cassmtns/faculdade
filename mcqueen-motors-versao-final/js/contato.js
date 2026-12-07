// contato.js
// Formulário de contato (não exige login).

const formContato = document.getElementById("form-contato");

formContato.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const erro = document.getElementById("erro-contato");
  const nome = document.getElementById("contato-nome").value;
  const email = document.getElementById("contato-email").value;
  const assunto = document.getElementById("contato-assunto").value;
  const mensagem = document.getElementById("contato-mensagem").value;

  try {
    validarNome(nome);
    validarEmail(email);
    if (assunto === "") {
      throw new Error("Escolha um assunto.");
    }
    if (mensagem.trim().length < 10) {
      throw new Error("A mensagem precisa ter pelo menos 10 caracteres.");
    }

    const mensagens = lerLista("mensagens");
    mensagens.push({ nome: nome, email: email, assunto: assunto, mensagem: mensagem });
    salvarLista("mensagens", mensagens);

    erro.textContent = "";
    formContato.reset();
    document.getElementById("sucesso").hidden = false;
  } catch (e) {
    erro.textContent = e.message;
  }
});
