// home.js
// Mostra os 4 primeiros carros disponíveis em "Recém-chegados".

const listaDestaques = document.getElementById("lista-destaques");

let i = 0;
let quantidade = 0;

// while: repete enquanto ainda tiver carro na lista e não tiver mostrado 4
while (i < carros.length && quantidade < 4) {
  if (carros[i].status === "Disponível") {
    listaDestaques.appendChild(criarCard(carros[i]));
    quantidade++;
  }
  i++;
}
