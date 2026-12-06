/* =====================================================================
   biblioteca.js  →  NOSSA BIBLIOTECA PRÓPRIA
   ---------------------------------------------------------------------
   Uma "biblioteca" é só um arquivo com funções reutilizáveis. Em vez de
   escrever a mesma lógica em várias páginas (formatar preço, validar
   e-mail, ler o localStorage...), escrevemos UMA vez aqui e chamamos de
   qualquer página.

   Como funciona sem "import/export"?
   Todas as páginas carregam este arquivo com <script src="js/biblioteca.js">
   ANTES dos outros scripts. Funções declaradas fora de qualquer bloco
   ficam "globais", então os scripts carregados depois conseguem usá-las.
   (Não usamos módulos ES6 porque eles não funcionam ao abrir o HTML
   direto pelo duplo clique, via file://, e a ideia é rodar sem servidor.)

   ORDEM DOS SCRIPTS NO HTML (importante!):
     1. biblioteca.js  (funções gerais)
     2. dados.js       (array de veículos)
     3. geral.js       (cabeçalho, menu, card de veículo)
     4. script da página (home.js, estoque.js, ...)
   ===================================================================== */


/* =========================== FORMATAÇÃO ============================== */

// Transforma 319900 em "R$ 319.900,00".
// toLocaleString é um método nativo do JavaScript que formata números
// no padrão de um país. "pt-BR" = Brasil, "BRL" = real.
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Mesma coisa, mas sem centavos: "R$ 319.900" (usado nos cards).
function formatarMoedaCurta(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  });
}

// 12400 → "12.400 km"
function formatarKm(km) {
  return km.toLocaleString("pt-BR") + " km";
}

// Recebe uma data salva como número (Date.now()) e devolve "05/12/2026 22:40".
function formatarDataHora(timestamp) {
  const data = new Date(timestamp);
  return data.toLocaleDateString("pt-BR") + " " +
         data.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

// Quantos dias se passaram desde uma data no formato "2026-12-01".
// Subtrair duas datas no JS dá a diferença em MILISSEGUNDOS.
// 1 dia = 1000 ms * 60 s * 60 min * 24 h = 86.400.000 ms.
function diasDesde(dataTexto) {
  const MILISSEGUNDOS_POR_DIA = 1000 * 60 * 60 * 24;
  const data = new Date(dataTexto + "T00:00:00"); // T00:00:00 evita erro de fuso horário
  const diferenca = Date.now() - data.getTime();
  return Math.floor(diferenca / MILISSEGUNDOS_POR_DIA);
}

// Remove tudo que não for dígito. "(62) 98000-1234" → "62980001234"
// /\D/g é uma expressão regular: \D = "qualquer coisa que NÃO é dígito",
// g = "global", ou seja, troca todas as ocorrências, não só a primeira.
function apenasNumeros(texto) {
  return texto.replace(/\D/g, "");
}


/* ========================= PERSISTÊNCIA ============================== */
/*
   localStorage  → os dados ficam salvos mesmo fechando o navegador.
   sessionStorage → os dados somem quando a aba é fechada.

   Os dois só guardam TEXTO. Por isso:
   - para SALVAR um array/objeto usamos JSON.stringify (objeto → texto)
   - para LER de volta usamos JSON.parse (texto → objeto)

   Para ver os dados salvos: F12 > aba "Application" (Chrome) ou
   "Armazenamento" (Firefox) > Local Storage.
*/

// Lê uma chave do armazenamento. Se não existir ou estiver corrompida,
// devolve "valorPadrao" (ex.: um array vazio).
// O parâmetro "armazenamento" tem valor padrão localStorage, então só
// passamos sessionStorage quando quisermos usar o outro.
function lerStorage(chave, valorPadrao, armazenamento = localStorage) {
  try {
    const texto = armazenamento.getItem(chave);

    if (texto === null) {
      return valorPadrao; // nada salvo ainda
    }

    return JSON.parse(texto); // pode dar erro se o texto não for um JSON válido
  } catch (erro) {
    // Se alguém editou o localStorage na mão e quebrou o JSON, o
    // JSON.parse lança um erro. Aqui ele é "capturado" e o site continua.
    console.error("Erro ao ler '" + chave + "' do armazenamento:", erro.message);
    return valorPadrao;
  }
}

// Salva qualquer valor (array, objeto, número...) convertido em texto JSON.
function salvarStorage(chave, valor, armazenamento = localStorage) {
  try {
    armazenamento.setItem(chave, JSON.stringify(valor));
  } catch (erro) {
    // Acontece, por exemplo, se o armazenamento estiver cheio (~5 MB).
    console.error("Erro ao salvar '" + chave + "':", erro.message);
    alert("Não foi possível salvar os dados no navegador.");
  }
}


/* ======================= USUÁRIO / LOGIN ============================= */

// O usuário logado fica no sessionStorage: fechou a aba, saiu da conta.
function obterUsuarioLogado() {
  return lerStorage("usuarioLogado", null, sessionStorage);
}

// Regra RN06 e RN08: certas ações exigem login. Se não estiver logado,
// mandamos para login.html levando junto o endereço de onde a pessoa
// estava (parâmetro "voltar"). Depois do login, o login.js lê esse
// parâmetro e devolve o usuário para o mesmo ponto.
// Retorna true se está logado, false se precisou redirecionar.
function exigirLogin() {
  if (obterUsuarioLogado() !== null) {
    return true;
  }

  // location.pathname = "/pasta/veiculo.html" → pegamos só "veiculo.html"
  const paginaAtual = location.pathname.split("/").pop();
  // location.search = "?id=3"   location.hash = "#interesse"
  const destino = paginaAtual + location.search + location.hash;

  // encodeURIComponent "protege" caracteres como ? e # para irem dentro da URL
  location.href = "login.html?voltar=" + encodeURIComponent(destino);
  return false;
}

// Favoritos: cada usuário tem sua própria lista, salva com a chave
// "favoritos_email@exemplo.com". A lista guarda só os ids dos veículos.
function obterFavoritos(email) {
  return lerStorage("favoritos_" + email, []);
}

function salvarFavoritos(email, listaDeIds) {
  salvarStorage("favoritos_" + email, listaDeIds);
}


/* ========================= VALIDAÇÕES ================================ */
/*
   Padrão usado em TODAS as validações:
   - se o valor estiver certo, a função não faz nada;
   - se estiver errado, ela LANÇA um erro (throw new Error("mensagem")).

   Quem chama usa try/catch: se cair no catch, mostra erro.message
   embaixo do campo. Assim a mensagem de erro fica definida num lugar só.
*/

function validarObrigatorio(valor, nomeDoCampo) {
  if (valor.trim() === "") { // trim() tira espaços do começo e do fim
    throw new Error("Preencha o campo " + nomeDoCampo + ".");
  }
}

function validarNomeCompleto(nome) {
  validarObrigatorio(nome, "nome");
  // split(" ") quebra o texto em pedaços a cada espaço:
  // "Ana Maria Souza" → ["Ana", "Maria", "Souza"]
  const partes = nome.trim().split(" ");
  if (partes.length < 2) {
    throw new Error("Digite nome e sobrenome.");
  }
}

function validarEmail(email) {
  validarObrigatorio(email, "e-mail");
  // Expressão regular simples: algo@algo.algo, sem espaços.
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formatoEmail.test(email.trim())) {
    throw new Error("E-mail inválido. Exemplo: nome@email.com");
  }
}

// RN09: WhatsApp com DDD + 9 dígitos = 11 números no total.
function validarTelefone(telefone) {
  validarObrigatorio(telefone, "WhatsApp");
  const numeros = apenasNumeros(telefone);

  if (numeros.length !== 11) {
    throw new Error("Informe DDD + 9 dígitos. Ex.: (62) 98000-1234");
  }

  const ddd = Number(numeros.slice(0, 2)); // slice(0, 2) = os 2 primeiros caracteres
  if (ddd < 11 || ddd > 99) {
    throw new Error("DDD inválido.");
  }

  if (numeros[2] !== "9") { // terceiro número (posição 2) deve ser 9
    throw new Error("Celular deve começar com 9 depois do DDD.");
  }
}

function validarSenha(senha) {
  if (senha.length < 6) {
    throw new Error("A senha precisa ter pelo menos 6 caracteres.");
  }
}

// Placa antiga (ABC-1234) ou Mercosul (ABC1D23).
function validarPlaca(placa) {
  validarObrigatorio(placa, "placa");
  const formatoPlaca = /^[A-Z]{3}-?[0-9][A-Z0-9][0-9]{2}$/;
  if (!formatoPlaca.test(placa.trim().toUpperCase())) {
    throw new Error("Placa inválida. Ex.: ABC-1234 ou ABC1D23");
  }
}


/* ================= EXIBIÇÃO DOS ERROS NA TELA ======================== */
/*
   Cada campo do formulário está dentro de uma <div class="campo"> que
   tem um <small class="mensagem-erro"></small>. Essas funções escrevem
   ou apagam a mensagem e colocam/tiram a borda vermelha do campo.
*/

function mostrarErro(campo, mensagem) {
  campo.classList.add("campo-invalido");
  // closest(".campo") sobe na árvore do HTML até achar a div .campo
  const caixa = campo.closest(".campo");
  const areaErro = caixa.querySelector(".mensagem-erro");
  areaErro.textContent = mensagem;
}

function limparErro(campo) {
  campo.classList.remove("campo-invalido");
  const caixa = campo.closest(".campo");
  const areaErro = caixa.querySelector(".mensagem-erro");
  areaErro.textContent = "";
}

// Função "atalho": recebe o campo e a função que valida ele.
// Exemplo de uso: validarCampo(inputEmail, validarEmail)
// Note que passamos a FUNÇÃO como parâmetro (sem os parênteses).
// Devolve true se o campo estiver ok, false se tiver erro.
function validarCampo(campo, funcaoDeValidacao) {
  try {
    funcaoDeValidacao(campo.value);
    limparErro(campo);
    return true;
  } catch (erro) {
    mostrarErro(campo, erro.message);
    return false;
  }
}


/* =========================== MÁSCARAS ================================ */

// Formata o telefone ENQUANTO a pessoa digita: 62980001234 → (62) 98000-1234
// Uso: campo.addEventListener("input", aplicarMascaraTelefone)
// Dentro de um evento, "this" é o próprio campo que disparou o evento.
function aplicarMascaraTelefone() {
  const numeros = apenasNumeros(this.value).slice(0, 11); // no máximo 11 dígitos

  if (numeros.length > 7) {
    this.value = "(" + numeros.slice(0, 2) + ") " + numeros.slice(2, 7) + "-" + numeros.slice(7);
  } else if (numeros.length > 2) {
    this.value = "(" + numeros.slice(0, 2) + ") " + numeros.slice(2);
  } else if (numeros.length > 0) {
    this.value = "(" + numeros;
  } else {
    this.value = "";
  }
}

// Deixa a placa sempre em maiúsculas enquanto digita.
function aplicarMascaraPlaca() {
  this.value = this.value.toUpperCase().slice(0, 8);
}


/* ========================== WHATSAPP ================================= */

// Número da loja (formato internacional, só dígitos: 55 + DDD + número).
const WHATSAPP_LOJA = "5582980028922";

// Monta o link oficial do WhatsApp com uma mensagem pronta.
// encodeURIComponent troca espaços e acentos por códigos que a URL aceita.
function linkWhatsApp(mensagem) {
  return "https://wa.me/" + WHATSAPP_LOJA + "?text=" + encodeURIComponent(mensagem);
}
