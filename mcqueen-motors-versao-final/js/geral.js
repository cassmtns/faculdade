// geral.js
// Código usado em TODAS as páginas: menu do celular, área do usuário e card de carro.

// ---------- MENU DO CELULAR ----------
const botaoMenu = document.getElementById("botao-menu");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto"); // coloca ou tira a classe "aberto"
});


// ---------- ÁREA DO USUÁRIO NO CABEÇALHO ----------
// "usuario" fica disponível para os outros scripts da página.
const usuario = pegarUsuarioLogado();

if (usuario !== null) {
  const primeiroNome = usuario.nome.split(" ")[0];

  document.getElementById("area-usuario").innerHTML = `
    <a href="login.html" class="botao botao-escuro">Olá, ${primeiroNome}</a>
    <button id="botao-sair" class="botao">Sair</button>
  `;

  document.getElementById("botao-sair").addEventListener("click", function () {
    sessionStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
  });
}


// ---------- CARD DE CARRO ----------
// Cria o card de um carro (usado na Home e no Estoque).
function criarCard(carro) {
  const card = document.createElement("article");
  card.className = "card";

  card.innerHTML = `
    <img src="${carro.foto}" alt="${carro.marca} ${carro.modelo}">
    <div class="card-corpo">
      <p class="marca">${carro.marca}</p>
      <h3>${carro.marca} ${carro.modelo}</h3>
      <p class="texto-suave">${carro.ano} | ${carro.km.toLocaleString("pt-BR")} km | ${carro.cambio}</p>
      <p class="preco">${formatarPreco(carro.preco)}</p>
      <a href="veiculo.html?id=${carro.id}" class="botao">Ver detalhes</a>
    </div>
  `;

  return card;
}
