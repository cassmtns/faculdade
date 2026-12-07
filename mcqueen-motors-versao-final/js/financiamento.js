// financiamento.js
// Simulador: entrada mínima de 20%, prazos de 12 a 60 meses.

const TAXA_JUROS = 0.0149; // 1,49% ao mês
const ENTRADA_MINIMA = 0.2; // 20%

const campoCarro = document.getElementById("sim-carro");
const campoValor = document.getElementById("sim-valor");
const campoEntrada = document.getElementById("sim-entrada");
const campoPrazo = document.getElementById("sim-prazo");
const erro = document.getElementById("erro-simulacao");
const resultado = document.getElementById("resultado");

// Coloca no select só os carros disponíveis
carros.forEach(function (carro) {
  if (carro.status === "Disponível") {
    const opcao = document.createElement("option");
    opcao.value = carro.id;
    opcao.textContent = carro.marca + " " + carro.modelo + " - " + formatarPreco(carro.preco);
    campoCarro.appendChild(opcao);
  }
});

// Ao escolher um carro, preenche o valor e sugere a entrada mínima
function preencherValor() {
  if (campoCarro.value === "") {
    campoValor.value = "";
    campoEntrada.value = "";
    return;
  }
  const carro = buscarCarro(Number(campoCarro.value));
  campoValor.value = carro.preco;
  campoEntrada.value = Math.round(carro.preco * ENTRADA_MINIMA);
}

campoCarro.addEventListener("change", preencherValor);

// Fórmula da parcela (Tabela Price)
function calcularParcela(valorFinanciado, meses) {
  return (valorFinanciado * TAXA_JUROS) / (1 - Math.pow(1 + TAXA_JUROS, -meses));
}

document.getElementById("botao-calcular").addEventListener("click", function () {
  const valor = Number(campoValor.value);
  const entrada = Number(campoEntrada.value);
  const meses = Number(campoPrazo.value);

  try {
    if (campoCarro.value === "") {
      throw new Error("Escolha um veículo.");
    }
    if (entrada < valor * ENTRADA_MINIMA) {
      throw new Error("A entrada mínima é de 20%: " + formatarPreco(valor * ENTRADA_MINIMA) + ".");
    }
    if (entrada >= valor) {
      throw new Error("A entrada precisa ser menor que o valor do veículo.");
    }

    const parcela = calcularParcela(valor - entrada, meses);

    document.getElementById("valor-parcela").textContent = meses + "x de " + formatarPreco(parcela);
    document.getElementById("valor-total").textContent = formatarPreco(entrada + parcela * meses);
    erro.textContent = "";
    resultado.hidden = false;

    // Guarda a simulação para aparecer no formulário de interesse
    sessionStorage.setItem("simulacao",
      "Simulação: entrada de " + formatarPreco(entrada) + " + " + meses + "x de " + formatarPreco(parcela) + ".");
  } catch (e) {
    erro.textContent = e.message;
    resultado.hidden = true;
  }
});

document.getElementById("botao-solicitar").addEventListener("click", function () {
  window.location.href = "veiculo.html?id=" + campoCarro.value + "#interesse";
});

// Se veio da página de um carro (financiamento.html?id=2), já seleciona ele
const idDaUrl = new URLSearchParams(window.location.search).get("id");
if (idDaUrl !== null) {
  campoCarro.value = idDaUrl;
  preencherValor();
}
