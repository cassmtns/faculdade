/* =====================================================================
   contato.js  (página contato.html)
   ---------------------------------------------------------------------
   Formulário de contato geral. Não exige login.
   As mensagens ficam salvas no localStorage com a chave "mensagensContato".
   ===================================================================== */

const formContato = document.querySelector("#form-contato");
const campoNome = document.querySelector("#contato-nome");
const campoEmail = document.querySelector("#contato-email");
const campoTelefone = document.querySelector("#contato-telefone");
const campoAssunto = document.querySelector("#contato-assunto");
const campoMensagem = document.querySelector("#contato-mensagem");

campoTelefone.addEventListener("input", aplicarMascaraTelefone);


/* ------------- VALIDAÇÕES DESTA PÁGINA ------------------------------- */

// Telefone é OPCIONAL: se estiver vazio, tudo bem. Se preencheu, tem
// que estar certo.
function validarTelefoneOpcional(valor) {
  if (valor.trim() === "") {
    return; // "return" vazio sai da função sem lançar erro
  }
  validarTelefone(valor);
}

function validarAssunto(valor) {
  if (valor === "") {
    throw new Error("Escolha um assunto.");
  }
}

function validarMensagem(valor) {
  if (valor.trim().length < 10) {
    throw new Error("Escreva pelo menos 10 caracteres.");
  }
}

/* ------------- VALIDAÇÃO AO SAIR DO CAMPO ----------------------------
   O evento "blur" dispara quando o campo perde o foco (a pessoa clicou
   fora ou apertou Tab). Assim o erro aparece logo, sem esperar o envio. */
campoNome.addEventListener("blur", function () { validarCampo(campoNome, validarNomeCompleto); });
campoEmail.addEventListener("blur", function () { validarCampo(campoEmail, validarEmail); });


/* ------------- ENVIO ------------------------------------------------- */
formContato.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nomeOk = validarCampo(campoNome, validarNomeCompleto);
  const emailOk = validarCampo(campoEmail, validarEmail);
  const telefoneOk = validarCampo(campoTelefone, validarTelefoneOpcional);
  const assuntoOk = validarCampo(campoAssunto, validarAssunto);
  const mensagemOk = validarCampo(campoMensagem, validarMensagem);

  if (!nomeOk || !emailOk || !telefoneOk || !assuntoOk || !mensagemOk) {
    mostrarAviso("Corrija os campos destacados.", "erro");
    return;
  }

  const mensagens = lerStorage("mensagensContato", []);
  mensagens.push({
    data: Date.now(),
    nome: campoNome.value.trim(),
    email: campoEmail.value.trim().toLowerCase(),
    telefone: campoTelefone.value,
    assunto: campoAssunto.value,
    mensagem: campoMensagem.value.trim()
  });
  salvarStorage("mensagensContato", mensagens);

  formContato.reset();
  mostrarAviso("Mensagem enviada! Respondemos em até 1 dia útil.");
});
