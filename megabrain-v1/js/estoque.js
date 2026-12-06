/* =====================================================================
   estoque.js  (página estoque.html)
   ---------------------------------------------------------------------
   Fluxo da página:
   1. Preenche os selects de marca, ano e câmbio com base nos dados.
   2. Lê os filtros que vieram na URL (da busca rápida da Home).
   3. Sempre que a pessoa mexe em qualquer filtro → aplicarFiltros():
        filtra → ordena → desenha os cards na tela.
   ===================================================================== */


/* ------------- SELEÇÃO DOS ELEMENTOS ---------------------------------
   Guardamos cada elemento numa constante para não precisar procurar
   no HTML toda vez (document.querySelector usa seletores do CSS). */
const formFiltros = document.querySelector("#form-filtros");
const campoBusca = document.querySelector("#filtro-busca");
const campoCategoria = document.querySelector("#filtro-categoria");
const campoMarca = document.querySelector("#filtro-marca");
const campoAno = document.querySelector("#filtro-ano");
const campoCambio = document.querySelector("#filtro-cambio");
const campoPreco = document.querySelector("#filtro-preco");
const campoKm = document.querySelector("#filtro-km");
const campoDisponiveis = document.querySelector("#filtro-disponiveis");
const campoOrdenacao = document.querySelector("#ordenacao");
const botaoLimpar = document.querySelector("#botao-limpar");
const listaVeiculos = document.querySelector("#lista-veiculos");
const contador = document.querySelector("#contador-resultados");
const mensagemVazia = document.querySelector("#mensagem-vazia");


/* ------------- 1. PREENCHER OS SELECTS ------------------------------- */
preencherSelect(campoMarca, valoresUnicos("marca"));
preencherSelect(campoCambio, valoresUnicos("cambio"));
// reverse() inverte a ordem: anos do mais novo para o mais antigo
preencherSelect(campoAno, valoresUnicos("ano").reverse());


/* ------------- 2. FILTROS VINDOS DA URL ------------------------------
   Se a pessoa usou a busca da Home, a URL fica assim:
   estoque.html?categoria=SUV&marca=Audi&anoMin=&precoMax=500000
   URLSearchParams é um recurso nativo do JS para ler esses valores.
   .get("categoria") devolve "SUV" (ou null se não existir).
   O "|| ''" garante texto vazio no lugar de null. */
const parametros = new URLSearchParams(location.search);
campoCategoria.value = parametros.get("categoria") || "";
campoMarca.value = parametros.get("marca") || "";
campoAno.value = parametros.get("anoMin") || "";
campoPreco.value = parametros.get("precoMax") || "";
campoBusca.value = parametros.get("busca") || "";


/* ------------- 3. LÓGICA DOS FILTROS --------------------------------- */

// Junta todos os valores dos filtros num único objeto.
// Number("") dá 0, então usamos 0 para dizer "sem filtro".
function lerFiltros() {
  return {
    busca: campoBusca.value.trim().toLowerCase(),
    categoria: campoCategoria.value,
    marca: campoMarca.value,
    anoMinimo: Number(campoAno.value),
    cambio: campoCambio.value,
    precoMaximo: Number(campoPreco.value),
    kmMaximo: Number(campoKm.value),
    somenteDisponiveis: campoDisponiveis.checked // checkbox: true ou false
  };
}

// Testa UM veículo contra todos os filtros. Basta falhar em um para
// devolver false (o veículo não aparece). Cada "if" é um filtro.
function passaNosFiltros(veiculo, filtros) {
  // Busca por nome: junta marca + modelo + versão e procura o texto digitado
  if (filtros.busca !== "") {
    const textoDoVeiculo = (veiculo.marca + " " + veiculo.modelo + " " + veiculo.versao).toLowerCase();
    if (!textoDoVeiculo.includes(filtros.busca)) {
      return false;
    }
  }

  if (filtros.categoria !== "" && veiculo.categoria !== filtros.categoria) {
    return false;
  }

  if (filtros.marca !== "" && veiculo.marca !== filtros.marca) {
    return false;
  }

  if (filtros.anoMinimo > 0 && veiculo.ano < filtros.anoMinimo) {
    return false;
  }

  if (filtros.cambio !== "" && veiculo.cambio !== filtros.cambio) {
    return false;
  }

  if (filtros.precoMaximo > 0 && veiculo.preco > filtros.precoMaximo) {
    return false;
  }

  if (filtros.kmMaximo > 0 && veiculo.km > filtros.kmMaximo) {
    return false;
  }

  if (filtros.somenteDisponiveis && veiculo.status !== "Disponível") {
    return false;
  }

  return true; // passou em todos os testes
}

// Ordena a lista conforme a opção escolhida, usando SWITCH.
// Em sort(a, b): "a.preco - b.preco" coloca o menor primeiro;
// "b.preco - a.preco" coloca o maior primeiro.
function ordenarVeiculos(lista, criterio) {
  switch (criterio) {
    case "menor-preco":
      lista.sort(function (a, b) { return a.preco - b.preco; });
      break; // "break" sai do switch; sem ele, o próximo case também rodaria
    case "maior-preco":
      lista.sort(function (a, b) { return b.preco - a.preco; });
      break;
    case "mais-novo":
      lista.sort(function (a, b) { return b.ano - a.ano; });
      break;
    case "menor-km":
      lista.sort(function (a, b) { return a.km - b.km; });
      break;
    default: // "recentes"
      lista.sort(function (a, b) { return a.dataEntrada < b.dataEntrada ? 1 : -1; });
  }
  return lista;
}

// Desenha os cards na tela.
function renderizarLista(lista) {
  listaVeiculos.innerHTML = ""; // apaga os cards antigos antes de desenhar os novos

  lista.forEach(function (veiculo) {
    listaVeiculos.appendChild(criarCardVeiculo(veiculo));
  });

  // Ternário para o plural: "1 veículo encontrado" / "5 veículos encontrados"
  contador.textContent = lista.length + (lista.length === 1 ? " veículo encontrado" : " veículos encontrados");

  // Mostra a mensagem de "nenhum resultado" só quando a lista está vazia
  mensagemVazia.hidden = lista.length > 0;
}

// Função principal: chamada no início e a cada mudança de filtro.
function aplicarFiltros() {
  const filtros = lerFiltros();
  const resultado = [];

  // for...of percorre cada item do array (outra forma de laço).
  for (const veiculo of veiculos) {
    if (veiculoVisivelNaVitrine(veiculo) && passaNosFiltros(veiculo, filtros)) {
      resultado.push(veiculo);
    }
  }

  ordenarVeiculos(resultado, campoOrdenacao.value);
  renderizarLista(resultado);
}


/* ------------- 4. EVENTOS --------------------------------------------
   "input"  dispara a cada tecla digitada (busca em tempo real).
   "change" dispara quando um select/checkbox muda de valor.
   Colocar o evento no <form> inteiro funciona porque os eventos
   "sobem" do campo até o formulário (isso se chama event bubbling). */
formFiltros.addEventListener("input", aplicarFiltros);
formFiltros.addEventListener("change", aplicarFiltros);
campoOrdenacao.addEventListener("change", aplicarFiltros);

botaoLimpar.addEventListener("click", function () {
  formFiltros.reset(); // volta todos os campos do form ao valor inicial
  aplicarFiltros();
});

// Primeira exibição ao abrir a página
aplicarFiltros();
