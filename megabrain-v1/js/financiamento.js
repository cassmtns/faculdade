/* =====================================================================
   financiamento.js  (página financiamento.html)
   ---------------------------------------------------------------------
   Simulador de financiamento (regras RN12, RN13 e RN14):
   - entrada mínima de 20% do valor do veículo
   - prazos de 12, 24, 36, 48 ou 60 meses
   - parcela calculada pela Tabela Price (juros compostos)
   - botão que leva a simulação para o formulário de interesse
   ===================================================================== */


/* ------------- CONFIGURAÇÕES (CONSTANTES) ----------------------------
   Num sistema real, o administrador mudaria estes valores no painel.
   Por convenção, constantes de configuração são escritas em MAIÚSCULAS. */
const TAXA_JUROS_MENSAL = 0.0149;  // 1,49% ao mês
const ENTRADA_MINIMA = 0.20;       // 20%
const PRAZOS = [12, 24, 36, 48, 60];

let prazoSelecionado = 48; // "let" porque muda quando a pessoa clica em outro prazo


/* ------------- ELEMENTOS --------------------------------------------- */
const campoVeiculo = document.querySelector("#sim-veiculo");
const campoValor = document.querySelector("#sim-valor");
const campoEntrada = document.querySelector("#sim-entrada");
const areaPrazos = document.querySelector("#opcoes-prazo");
const botaoSolicitar = document.querySelector("#botao-solicitar");

document.querySelector("#taxa-juros").textContent =
  (TAXA_JUROS_MENSAL * 100).toFixed(2).replace(".", ",") + "% ao mês"; // 0.0149 → "1,49% ao mês"


/* ------------- 1. LISTA DE VEÍCULOS NO SELECT ------------------------
   Só carros "Disponível" podem ser financiados. */
veiculos.forEach(function (veiculo) {
  if (veiculo.status === "Disponível") {
    const opcao = document.createElement("option");
    opcao.value = veiculo.id;
    opcao.textContent = veiculo.marca + " " + veiculo.modelo + " " + veiculo.ano + " | " + formatarMoedaCurta(veiculo.preco);
    campoVeiculo.appendChild(opcao);
  }
});


/* ------------- 2. BOTÕES DE PRAZO (laço for) ------------------------- */
for (let i = 0; i < PRAZOS.length; i++) {
  const prazo = PRAZOS[i];
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao-prazo";
  botao.textContent = prazo + "x";

  if (prazo === prazoSelecionado) {
    botao.classList.add("selecionado");
  }

  botao.addEventListener("click", function () {
    prazoSelecionado = prazo;

    // Desmarca todos e marca só o clicado
    document.querySelectorAll(".botao-prazo").forEach(function (b) {
      b.classList.remove("selecionado");
    });
    botao.classList.add("selecionado");

    calcular();
  });

  areaPrazos.appendChild(botao);
}


/* ------------- 3. FÓRMULA DA PARCELA ---------------------------------
   Tabela Price (a mais usada em financiamento de veículos):

                      valorFinanciado × taxa
     parcela = ---------------------------------
                 1 − (1 + taxa) ^ (−número de parcelas)

   Math.pow(base, expoente) calcula potência. */
function calcularParcela(valorFinanciado, taxa, parcelas) {
  return (valorFinanciado * taxa) / (1 - Math.pow(1 + taxa, -parcelas));
}


/* ------------- 4. VALIDAÇÕES DO SIMULADOR ---------------------------- */
function validarValorVeiculo(valor) {
  if (valor === "" || Number(valor) <= 0) {
    throw new Error("Informe o valor do veículo.");
  }
}

function validarEntrada(valorEntrada) {
  const valor = Number(campoValor.value);
  const entrada = Number(valorEntrada);
  const minimo = valor * ENTRADA_MINIMA;

  if (entrada < minimo) {
    throw new Error("A entrada mínima é de 20%: " + formatarMoeda(minimo) + ".");
  }
  if (entrada >= valor) {
    throw new Error("A entrada precisa ser menor que o valor do veículo.");
  }
}


/* ------------- 5. CÁLCULO E EXIBIÇÃO --------------------------------- */
function calcular() {
  const valorOk = validarCampo(campoValor, validarValorVeiculo);
  const entradaOk = valorOk && validarCampo(campoEntrada, validarEntrada);
  // Com &&, se valorOk for false o JS nem executa a segunda parte.

  if (!valorOk || !entradaOk) {
    document.querySelector("#valor-parcela").textContent = "R$ 0,00";
    botaoSolicitar.disabled = true;
    return null; // null = "não há simulação válida"
  }

  const valor = Number(campoValor.value);
  const entrada = Number(campoEntrada.value);
  const financiado = valor - entrada;
  const parcela = calcularParcela(financiado, TAXA_JUROS_MENSAL, prazoSelecionado);

  document.querySelector("#rotulo-parcela").textContent = "Parcela mensal estimada (" + prazoSelecionado + "x)";
  document.querySelector("#valor-parcela").textContent = formatarMoeda(parcela);
  document.querySelector("#valor-financiado").textContent = formatarMoeda(financiado);
  document.querySelector("#total-prazo").textContent = formatarMoeda(parcela * prazoSelecionado);
  botaoSolicitar.disabled = false;

  // Devolve os números para quem precisar (o botão Solicitar usa)
  return { valor: valor, entrada: entrada, prazo: prazoSelecionado, parcela: parcela };
}

// Quando escolhe um carro: preenche o valor e sugere a entrada mínima.
function selecionarVeiculo() {
  if (campoVeiculo.value === "") {
    campoValor.readOnly = false; // "outro valor": deixa digitar
    calcular();
    return;
  }

  const veiculo = buscarVeiculoPorId(campoVeiculo.value);
  campoValor.value = veiculo.preco;
  campoValor.readOnly = true; // valor do carro do estoque não pode ser alterado
  campoEntrada.value = Math.ceil(veiculo.preco * ENTRADA_MINIMA); // ceil arredonda para cima
  calcular();
}


/* ------------- 6. EVENTOS -------------------------------------------- */
campoVeiculo.addEventListener("change", selecionarVeiculo);
campoValor.addEventListener("input", calcular);
campoEntrada.addEventListener("input", calcular);

// RN14: guarda a simulação e leva para o formulário de interesse do carro.
botaoSolicitar.addEventListener("click", function () {
  if (campoVeiculo.value === "") {
    mostrarAviso("Escolha um veículo do estoque para solicitar aprovação.", "erro");
    campoVeiculo.focus();
    return;
  }

  const simulacao = calcular();
  if (simulacao === null) {
    return;
  }

  simulacao.veiculoId = Number(campoVeiculo.value);
  salvarStorage("simulacaoPendente", simulacao, sessionStorage);

  // O veiculo.js mostra a simulação e, se não estiver logado, pede login.
  location.href = "veiculo.html?id=" + simulacao.veiculoId + "#interesse";
});


/* ------------- 7. INÍCIO ---------------------------------------------
   Se veio da página do carro (financiamento.html?id=3), já seleciona. */
const idDaUrl = new URLSearchParams(location.search).get("id");

if (idDaUrl !== null) {
  campoVeiculo.value = idDaUrl;
  // Se o id não for de um carro disponível, o select fica vazio ("")
  if (campoVeiculo.value === idDaUrl) {
    selecionarVeiculo();
  } else {
    calcular();
  }
} else {
  calcular();
}
