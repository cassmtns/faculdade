/* =====================================================================
   home.js  (página index.html)
   ---------------------------------------------------------------------
   1. Preenche o <select> de marcas da busca rápida
   2. Mostra os 4 veículos mais recentes em "Recém-chegados"
   ===================================================================== */


/* ------------- 1. MARCAS NA BUSCA RÁPIDA ----------------------------- */
const selectMarcaBusca = document.querySelector("#busca-marca");
preencherSelect(selectMarcaBusca, valoresUnicos("marca")); // funções do geral.js e dados.js


/* ------------- 2. RECÉM-CHEGADOS ------------------------------------- */
function mostrarRecemChegados() {
  const container = document.querySelector("#lista-recem-chegados");
  const QUANTIDADE = 4;

  // filter cria um NOVO array só com os itens que passam no teste.
  // Aqui passamos a própria função veiculoVisivelNaVitrine (do dados.js)
  // como teste: ela devolve true/false para cada veículo.
  const visiveis = veiculos.filter(veiculoVisivelNaVitrine);

  // sort reorganiza o array. A função de comparação recebe dois itens
  // (a e b) e deve devolver um número negativo se "a" vem antes, ou
  // positivo se "b" vem antes. Datas no formato "2026-11-28" podem ser
  // comparadas como texto, porque o ano vem primeiro.
  // Resultado: mais recente primeiro.
  visiveis.sort(function (a, b) {
    return a.dataEntrada < b.dataEntrada ? 1 : -1;
  });

  // Laço WHILE: repete ENQUANTO a condição for verdadeira.
  // Paramos quando já temos 4 carros OU quando acabou a lista.
  // Pulamos os reservados, porque não estão aceitando novas propostas.
  const selecionados = [];
  let i = 0;

  while (selecionados.length < QUANTIDADE && i < visiveis.length) {
    if (visiveis[i].status === "Disponível") {
      selecionados.push(visiveis[i]);
    }
    i++; // sem esta linha o laço nunca terminaria (loop infinito!)
  }

  // Para cada veículo escolhido, criamos o card e colocamos na página.
  selecionados.forEach(function (veiculo) {
    const card = criarCardVeiculo(veiculo); // função do geral.js
    container.appendChild(card);
  });
}

mostrarRecemChegados();
