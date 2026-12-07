// biblioteca.js
// Nossa biblioteca própria: funções usadas em várias páginas.

// 319900 -> "R$ 319.900,00"
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Lê uma lista salva no localStorage. Se ainda não existir, devolve uma lista vazia.
function lerLista(chave) {
  try {
    const texto = localStorage.getItem(chave);
    if (texto === null) {
      return [];
    }
    return JSON.parse(texto); // texto -> array
  } catch (erro) {
    console.log("Erro ao ler " + chave + ": " + erro.message);
    return [];
  }
}

// Salva uma lista no localStorage (array -> texto).
function salvarLista(chave, lista) {
  localStorage.setItem(chave, JSON.stringify(lista));
}

// Devolve o usuário logado (guardado no sessionStorage) ou null.
function pegarUsuarioLogado() {
  const texto = sessionStorage.getItem("usuarioLogado");
  if (texto === null) {
    return null;
  }
  return JSON.parse(texto);
}

// Guarda a página atual e manda a pessoa para o login.
// Depois de entrar, o login.js traz ela de volta para cá.
function irParaLogin() {
  alert("Para continuar, entre na sua conta ou faça um cadastro.");
  sessionStorage.setItem("voltarPara", window.location.href);
  window.location.href = "login.html";
}


// ---------- VALIDAÇÕES ----------
// Cada função lança um erro (throw) quando o valor está errado.
// Quem chama usa try/catch para mostrar a mensagem na tela.

function validarObrigatorio(valor, nomeDoCampo) {
  if (valor.trim() === "") {
    throw new Error("Preencha o campo " + nomeDoCampo + ".");
  }
}

function validarNome(nome) {
  validarObrigatorio(nome, "nome");
  if (nome.trim().split(" ").length < 2) {
    throw new Error("Digite nome e sobrenome.");
  }
}

function validarEmail(email) {
  validarObrigatorio(email, "e-mail");
  if (!email.includes("@") || !email.includes(".")) {
    throw new Error("Digite um e-mail válido. Ex.: nome@email.com");
  }
}

// Telefone: DDD + 9 dígitos, só números. Ex.: 62980001234
function validarTelefone(telefone) {
  validarObrigatorio(telefone, "telefone");
  if (telefone.length !== 11 || isNaN(telefone)) {
    throw new Error("Telefone: digite DDD + número, só números (11 dígitos).");
  }
}
