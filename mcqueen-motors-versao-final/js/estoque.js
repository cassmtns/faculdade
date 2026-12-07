// estoque.js
// Filtra, ordena e mostra os carros na página de estoque.

const listaCarros = document.getElementById("lista-carros");
const contador = document.getElementById("contador");

const campoBusca = document.getElementById("filtro-busca");
const campoCategoria = document.getElementById("filtro-categoria");
const campoMarca = document.getElementById("filtro-marca");
const campoAno = document.getElementById("filtro-ano");
const campoPreco = document.getElementById("filtro-preco");
const campoKm = document.getElementById("filtro-km");
const campoOrdem = document.getElementById("ordem");


// Ordena a lista de acordo com a opção escolhida
function ordenar(lista) {
  switch (campoOrdem.value) {
    case "menor-preco":
      lista.sort(function (a, b) { return a.preco - b.preco; });
      break;
    case "maior-preco":
      lista.sort(function (a, b) { return b.preco - a.preco; });
      break;
    case "mais-novo":
      lista.sort(function (a, b) { return b.ano - a.ano; });
      break;
    default:
      // "recentes": mantém a ordem do array
      break;
  }
}

function mostrarCarros() {
  const busca = campoBusca.value.toLowerCase();
  const resultado = [];

  carros.forEach(function (carro) {
    const nome = (carro.marca + " " + carro.modelo).toLowerCase();
    let mostrar = true;

    if (carro.status === "Vendido") mostrar = false;
    if (busca !== "" && !nome.includes(busca)) mostrar = false;
    if (campoCategoria.value !== "" && carro.categoria !== campoCategoria.value) mostrar = false;
    if (campoMarca.value !== "" && carro.marca !== campoMarca.value) mostrar = false;
    if (campoAno.value !== "" && carro.ano < Number(campoAno.value)) mostrar = false;
    if (campoPreco.value !== "" && carro.preco > Number(campoPreco.value)) mostrar = false;
    if (campoKm.value !== "" && carro.km > Number(campoKm.value)) mostrar = false;

    if (mostrar) {
      resultado.push(carro);
    }
  });

  ordenar(resultado);

  listaCarros.innerHTML = ""; // apaga os cards antigos
  resultado.forEach(function (carro) {
    listaCarros.appendChild(criarCard(carro));
  });

  // ternário: singular ou plural
  contador.textContent = resultado.length + (resultado.length === 1 ? " veículo encontrado" : " veículos encontrados");
}

// Qualquer mudança nos filtros mostra a lista de novo
campoBusca.addEventListener("input", mostrarCarros);
campoCategoria.addEventListener("change", mostrarCarros);
campoMarca.addEventListener("change", mostrarCarros);
campoAno.addEventListener("change", mostrarCarros);
campoPreco.addEventListener("change", mostrarCarros);
campoKm.addEventListener("change", mostrarCarros);
campoOrdem.addEventListener("change", mostrarCarros);

document.getElementById("botao-limpar").addEventListener("click", function () {
  document.getElementById("form-filtros").reset();
  mostrarCarros();
});

mostrarCarros();
