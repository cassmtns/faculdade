/* =====================================================================
   avalie.js  (página avalie.html)
   ---------------------------------------------------------------------
   Formulário de avaliação do usado (regras RN15 e RN16).
   Detalhe interessante (RN06 + RN08): a pessoa pode PREENCHER sem
   login. Ao enviar sem estar logada, guardamos o que ela digitou como
   "rascunho" no sessionStorage, mandamos para o login, e quando ela
   volta, o formulário é preenchido de novo automaticamente.
   ===================================================================== */

const formAvaliacao = document.querySelector("#form-avaliacao");
const campoMarca = document.querySelector("#av-marca");
const campoModelo = document.querySelector("#av-modelo");
const campoVersao = document.querySelector("#av-versao");
const campoAno = document.querySelector("#av-ano");
const campoKm = document.querySelector("#av-km");
const campoEstado = document.querySelector("#av-estado");
const campoPlaca = document.querySelector("#av-placa");
const campoFotos = document.querySelector("#av-fotos");
const campoObservacoes = document.querySelector("#av-observacoes");

// Ids dos campos que entram no rascunho. (Arquivos de foto não dá para
// guardar no sessionStorage, então a pessoa escolhe as fotos de novo.)
const CAMPOS_DO_RASCUNHO = ["av-marca", "av-modelo", "av-versao", "av-ano", "av-km", "av-estado", "av-placa", "av-observacoes"];

const ANO_ATUAL = new Date().getFullYear();
const usuario = obterUsuarioLogado();


/* ------------- MENSAGEM PARA QUEM ESTÁ LOGADO ------------------------ */
if (usuario !== null) {
  document.querySelector("#aviso-usuario").textContent = "Enviando como " + usuario.nome + " (" + usuario.email + ").";
}


/* ------------- RECUPERAR RASCUNHO ------------------------------------ */
const rascunho = lerStorage("rascunhoAvaliacao", null, sessionStorage);

if (rascunho !== null && usuario !== null) {
  CAMPOS_DO_RASCUNHO.forEach(function (id) {
    // rascunho[id] = notação de colchetes, ex.: rascunho["av-marca"]
    document.getElementById(id).value = rascunho[id];
  });
  sessionStorage.removeItem("rascunhoAvaliacao");
  mostrarAviso("Pronto! Seus dados foram mantidos. Confira e envie.");
}


/* ------------- VALIDAÇÕES ESPECÍFICAS -------------------------------- */
function validarAno(valor) {
  const ano = Number(valor);
  if (valor === "" || ano < 1980 || ano > ANO_ATUAL + 1) {
    throw new Error("Informe um ano entre 1980 e " + (ANO_ATUAL + 1) + ".");
  }
}

function validarKm(valor) {
  if (valor === "" || Number(valor) < 0) {
    throw new Error("Informe a quilometragem atual.");
  }
}

// Esta função "fabrica" outra função. criarValidadorObrigatorio("marca")
// devolve uma função que valida o campo marca. Assim reaproveitamos a
// validarObrigatorio da biblioteca para vários campos.
function criarValidadorObrigatorio(nomeDoCampo) {
  return function (valor) {
    validarObrigatorio(valor, nomeDoCampo);
  };
}


/* ------------- RN16: CLASSIFICAÇÃO INTERNA --------------------------- */
function classificarAvaliacao(ano, km) {
  const idade = ANO_ATUAL - ano;
  // || = "OU": basta uma das condições ser verdadeira
  return (idade > 10 || km > 150000) ? "Avaliação Especial / Repasse" : "Padrão";
}


/* ------------- ENVIO ------------------------------------------------- */
campoPlaca.addEventListener("input", aplicarMascaraPlaca);

formAvaliacao.addEventListener("submit", function (evento) {
  evento.preventDefault();

  // Validamos tudo e guardamos os resultados num array.
  const resultados = [
    validarCampo(campoMarca, criarValidadorObrigatorio("marca")),
    validarCampo(campoModelo, criarValidadorObrigatorio("modelo")),
    validarCampo(campoVersao, criarValidadorObrigatorio("versão")),
    validarCampo(campoAno, validarAno),
    validarCampo(campoKm, validarKm),
    validarCampo(campoEstado, criarValidadorObrigatorio("estado geral")),
    validarCampo(campoPlaca, validarPlaca)
  ];

  // includes(false): se algum deu false, o formulário tem erro
  if (resultados.includes(false)) {
    mostrarAviso("Corrija os campos destacados.", "erro");
    return;
  }

  // Sem login: salva rascunho e manda para o login (volta para cá depois)
  if (usuario === null) {
    const novoRascunho = {};
    CAMPOS_DO_RASCUNHO.forEach(function (id) {
      novoRascunho[id] = document.getElementById(id).value;
    });
    salvarStorage("rascunhoAvaliacao", novoRascunho, sessionStorage);
    exigirLogin();
    return;
  }

  // Nomes das fotos escolhidas (campoFotos.files é uma lista de arquivos)
  const nomesDasFotos = [];
  for (let i = 0; i < campoFotos.files.length; i++) {
    nomesDasFotos.push(campoFotos.files[i].name);
  }

  const ano = Number(campoAno.value);
  const km = Number(campoKm.value);

  const avaliacao = {
    id: Date.now(),
    data: Date.now(),
    clienteEmail: usuario.email,
    clienteNome: usuario.nome,
    marca: campoMarca.value.trim(),
    modelo: campoModelo.value.trim(),
    versao: campoVersao.value.trim(),
    ano: ano,
    km: km,
    estado: campoEstado.value,
    placa: campoPlaca.value.trim().toUpperCase(),
    observacoes: campoObservacoes.value.trim(),
    fotos: nomesDasFotos,
    classificacaoInterna: classificarAvaliacao(ano, km) // só a equipe vê (RN16)
  };

  const avaliacoes = lerStorage("avaliacoes", []);
  avaliacoes.push(avaliacao);
  salvarStorage("avaliacoes", avaliacoes);

  console.log("Avaliação registrada. Classificação interna:", avaliacao.classificacaoInterna);

  const caixa = document.querySelector("#avaliacao-enviada");
  caixa.innerHTML = `
    <p><strong>Avaliação solicitada!</strong></p>
    <p>Recebemos os dados do seu ${avaliacao.marca} ${avaliacao.modelo} ${avaliacao.ano}.
    Nossa equipe retorna com a pré-avaliação em até 1 dia útil.</p>
  `;
  caixa.hidden = false;
  formAvaliacao.reset();
  mostrarAviso("Avaliação enviada!");
});
