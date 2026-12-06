/* =====================================================================
   geral.js
   ---------------------------------------------------------------------
   Código que TODAS as páginas usam:
   1. Menu responsivo (botão ☰ no celular)
   2. Destacar no menu a página atual
   3. Trocar "Entrar / Cadastrar" por "Olá, Fulano / Sair" quando logado
   4. Função que cria o card de um veículo (usada na Home e no Estoque)
   5. Avisos flutuantes ("toast") de sucesso/erro
   ===================================================================== */


/* ------------------------- 1. MENU MOBILE ----------------------------
   No celular o menu começa escondido (CSS). Ao clicar no botão ☰,
   colocamos ou tiramos a classe "aberto" do <nav>. O CSS mostra o menu
   quando essa classe existe. classList.toggle faz exatamente isso:
   se a classe existe, remove; se não existe, adiciona.
   --------------------------------------------------------------------- */
const botaoMenu = document.querySelector(".botao-menu");
const menuPrincipal = document.querySelector("#menu-principal");

botaoMenu.addEventListener("click", function () {
  menuPrincipal.classList.toggle("aberto");

  // aria-expanded avisa leitores de tela se o menu está aberto ou fechado
  const estaAberto = menuPrincipal.classList.contains("aberto");
  botaoMenu.setAttribute("aria-expanded", estaAberto);
});


/* ------------------- 2. LINK ATIVO NO MENU ---------------------------
   Descobrimos o nome do arquivo atual (ex.: "estoque.html") e colocamos
   a classe "ativo" no link do menu que aponta para ele.
   --------------------------------------------------------------------- */
let paginaAtual = location.pathname.split("/").pop();

// Se abrir só a pasta, o nome vem vazio: consideramos index.html
if (paginaAtual === "") {
  paginaAtual = "index.html";
}

// A página de detalhes faz parte do "Estoque", então destacamos Estoque.
// Operador TERNÁRIO: condição ? valorSeVerdadeiro : valorSeFalso
const paginaDoMenu = paginaAtual === "veiculo.html" ? "estoque.html" : paginaAtual;

document.querySelectorAll(".menu-principal a").forEach(function (link) {
  if (link.getAttribute("href") === paginaDoMenu) {
    link.classList.add("ativo");
  }
});


/* ------------------- 3. ÁREA DO USUÁRIO ------------------------------
   Se tem alguém logado, troca os botões do cabeçalho.
   --------------------------------------------------------------------- */
function atualizarAreaUsuario() {
  const areaUsuario = document.querySelector("#area-usuario");
  const usuario = obterUsuarioLogado(); // da biblioteca.js

  if (usuario === null) {
    return; // ninguém logado: deixa os botões "Entrar" e "Cadastrar" do HTML
  }

  // Pegamos só o primeiro nome: "Cassio Martins" → "Cassio"
  const primeiroNome = usuario.nome.split(" ")[0];

  // innerHTML substitui todo o conteúdo da div pelo HTML abaixo.
  // As crases (`) permitem escrever texto em várias linhas e inserir
  // variáveis com ${ }. Isso se chama "template string".
  areaUsuario.innerHTML = `
    <a href="login.html" class="botao botao-escuro">Olá, ${primeiroNome}</a>
    <button type="button" class="botao botao-primario" id="botao-sair">Sair</button>
  `;

  // O botão "Sair" acabou de ser criado, então só agora conseguimos selecioná-lo.
  document.querySelector("#botao-sair").addEventListener("click", fazerLogout);
}

function fazerLogout() {
  sessionStorage.removeItem("usuarioLogado");
  location.href = "index.html";
}

atualizarAreaUsuario();


/* ------------------- 4. CARD DE VEÍCULO ------------------------------
   Recebe UM objeto veículo e devolve um elemento <article> pronto para
   ser colocado na página com appendChild.
   --------------------------------------------------------------------- */

// SWITCH: compara o valor com cada "case". É uma alternativa mais
// organizada a vários if/else seguidos. O "return" já sai da função,
// por isso não precisamos de "break" aqui.
function classeDoStatus(status) {
  switch (status) {
    case "Disponível":
      return "status-disponivel";
    case "Reservado":
      return "status-reservado";
    case "Vendido":
      return "status-vendido";
    default:
      return "";
  }
}

function criarCardVeiculo(veiculo) {
  // createElement cria um elemento HTML "solto", ainda fora da página.
  const card = document.createElement("article");
  card.classList.add("card-veiculo");

  // Montamos o HTML dos selos (Laudo Aprovado, Único Dono...) com forEach.
  let htmlSelos = "";
  veiculo.selos.forEach(function (selo) {
    htmlSelos += `<span class="selo">${selo}</span>`;
  });

  const vendido = veiculo.status === "Vendido";

  card.innerHTML = `
    <div class="card-imagem">
      <img src="${veiculo.fotos[0]}" alt="${veiculo.marca} ${veiculo.modelo}">
      <span class="selo-status ${classeDoStatus(veiculo.status)}">● ${veiculo.status}</span>
      <span class="selo-categoria">${veiculo.categoria}</span>
      ${vendido ? '<div class="tarja-vendido">VENDIDO</div>' : ""}
    </div>
    <div class="card-corpo">
      <p class="card-marca">${veiculo.marca}</p>
      <h3 class="card-titulo">${veiculo.marca} ${veiculo.modelo}</h3>
      <p class="card-versao">${veiculo.versao}</p>
      <ul class="card-info">
        <li>${veiculo.ano}</li>
        <li>${formatarKm(veiculo.km)}</li>
        <li>${veiculo.cambio}</li>
      </ul>
      <div class="card-selos">${htmlSelos}</div>
      <div class="card-rodape">
        <div>
          <small>À vista</small>
          <strong>${formatarMoedaCurta(veiculo.preco)}</strong>
        </div>
        <a href="veiculo.html?id=${veiculo.id}" class="botao botao-primario">Ver detalhes</a>
      </div>
    </div>
  `;

  return card;
}


/* ------------------- 5. AVISO FLUTUANTE ------------------------------
   Cria uma caixinha no canto da tela, e REMOVE ela depois de 4 segundos.
   Mostra os dois lados da manipulação do DOM: criar e remover elementos.
   tipo: "sucesso" (verde) ou "erro" (vermelho).
   --------------------------------------------------------------------- */
function mostrarAviso(texto, tipo = "sucesso") {
  // Se já tiver um aviso na tela, remove para não ficar um em cima do outro
  document.querySelectorAll(".aviso").forEach(function (antigo) {
    antigo.remove();
  });

  const aviso = document.createElement("div");
  aviso.classList.add("aviso", "aviso-" + tipo);
  aviso.textContent = texto;

  document.body.appendChild(aviso); // agora o aviso aparece na página

  // setTimeout executa a função depois de X milissegundos (4000 = 4 s)
  setTimeout(function () {
    aviso.remove(); // tira o elemento da página
  }, 4000);
}


/* ------------------- 6. PREENCHER UM <select> ------------------------
   Recebe um <select> e uma lista de valores e cria um <option> para
   cada valor, usando um laço FOR clássico:
     for (início; condição para continuar; o que fazer a cada volta)
   --------------------------------------------------------------------- */
function preencherSelect(select, valores) {
  for (let i = 0; i < valores.length; i++) {
    const opcao = document.createElement("option");
    opcao.value = valores[i];
    opcao.textContent = valores[i];
    select.appendChild(opcao);
  }
}


/* ------------------- ANO NO RODAPÉ ----------------------------------- */
const spanAno = document.querySelector("#ano-atual");
if (spanAno) { // nem toda página precisa ter, então testamos antes
  spanAno.textContent = new Date().getFullYear();
}
