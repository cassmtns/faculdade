// veiculo.js
// Mostra os detalhes de um carro (veiculo.html?id=3), os favoritos e o formulário de interesse.

const idDaUrl = Number(new URLSearchParams(window.location.search).get("id"));

try {
  const carro = buscarCarro(idDaUrl); // lança erro se o id não existir

  if (carro.status === "Vendido") {
    throw new Error("Este veículo não está mais disponível.");
  }

  mostrarCarro(carro);
  configurarBotoes(carro);
  configurarFormulario(carro);
  document.getElementById("detalhes").hidden = false;
} catch (erro) {
  document.getElementById("mensagem-erro").textContent = erro.message;
  document.getElementById("caixa-erro").hidden = false;
} finally {
  document.getElementById("carregando").remove(); // roda sempre, com ou sem erro
}


// ---------- PREENCHER A PÁGINA ----------
function mostrarCarro(carro) {
  document.title = carro.marca + " " + carro.modelo + " | McQueen Motors";
  document.getElementById("foto").src = carro.foto;
  document.getElementById("foto").alt = carro.marca + " " + carro.modelo;
  document.getElementById("marca").textContent = carro.marca;
  document.getElementById("titulo").textContent = carro.marca + " " + carro.modelo;
  document.getElementById("versao").textContent = carro.versao;
  document.getElementById("preco").textContent = formatarPreco(carro.preco);

  const selos = document.getElementById("selos");
  carro.selos.forEach(function (selo) {
    selos.innerHTML += `<span class="selo">${selo}</span>`;
  });

  document.getElementById("ficha").innerHTML = `
    <li><span>Ano</span> ${carro.ano}</li>
    <li><span>Quilometragem</span> ${carro.km.toLocaleString("pt-BR")} km</li>
    <li><span>Câmbio</span> ${carro.cambio}</li>
    <li><span>Combustível</span> ${carro.combustivel}</li>
    <li><span>Cor</span> ${carro.cor}</li>
    <li><span>Categoria</span> ${carro.categoria}</li>
  `;

  const opcionais = document.getElementById("opcionais");
  carro.opcionais.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    opcionais.appendChild(li);
  });
}


// ---------- BOTÕES ----------
function configurarBotoes(carro) {
  const botaoInteresse = document.getElementById("botao-interesse");
  const botaoFavorito = document.getElementById("botao-favorito");

  document.getElementById("botao-simular").href = "financiamento.html?id=" + carro.id;

  // Carro reservado não recebe novas propostas
  if (carro.status === "Reservado") {
    botaoInteresse.disabled = true;
    document.getElementById("aviso-reservado").hidden = false;
  }

  botaoInteresse.addEventListener("click", function () {
    if (usuario === null) {
      irParaLogin();
    } else {
      document.getElementById("interesse").scrollIntoView();
    }
  });

  // Favoritos: cada usuário tem sua lista, salva como "favoritos_email"
  atualizarTextoFavorito(carro);

  botaoFavorito.addEventListener("click", function () {
    if (usuario === null) {
      irParaLogin();
      return;
    }

    const chave = "favoritos_" + usuario.email;
    let favoritos = lerLista(chave);

    if (favoritos.includes(carro.id)) {
      // remove: fica só com os ids diferentes deste carro
      favoritos = favoritos.filter(function (id) { return id !== carro.id; });
    } else {
      favoritos.push(carro.id);
    }

    salvarLista(chave, favoritos);
    atualizarTextoFavorito(carro);
  });
}

function atualizarTextoFavorito(carro) {
  if (usuario === null) {
    return;
  }
  const favoritos = lerLista("favoritos_" + usuario.email);
  const salvo = favoritos.includes(carro.id);
  document.getElementById("botao-favorito").textContent = salvo ? "Remover dos favoritos" : "Salvar nos favoritos";
}


// ---------- FORMULÁRIO DE INTERESSE ----------
function configurarFormulario(carro) {
  if (carro.status === "Reservado") {
    return; // não mostra o formulário
  }

  if (usuario === null) {
    document.getElementById("precisa-login").hidden = false;
    document.getElementById("link-login").addEventListener("click", irParaLogin);
    return;
  }

  const form = document.getElementById("form-interesse");
  form.hidden = false;

  // Preenche com os dados da conta
  document.getElementById("nome").value = usuario.nome;
  document.getElementById("telefone").value = usuario.telefone;
  document.getElementById("email").value = usuario.email;
  document.getElementById("veiculo").value = carro.marca + " " + carro.modelo + " " + carro.ano;

  // Se veio do simulador, a simulação já entra na mensagem
  const simulacao = sessionStorage.getItem("simulacao");
  if (simulacao !== null) {
    document.getElementById("mensagem").value = simulacao;
    sessionStorage.removeItem("simulacao");
  }

  form.addEventListener("submit", function (evento) {
    evento.preventDefault(); // não recarrega a página

    const erro = document.getElementById("erro-interesse");
    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const email = document.getElementById("email").value;

    try {
      validarNome(nome);
      validarTelefone(telefone);
      validarEmail(email);

      const interesses = lerLista("interesses");
      interesses.push({
        carroId: carro.id,
        veiculo: document.getElementById("veiculo").value,
        nome: nome,
        telefone: telefone,
        email: email,
        troca: document.getElementById("troca").value,
        contato: document.getElementById("contato").value,
        mensagem: document.getElementById("mensagem").value,
        data: new Date().toLocaleString("pt-BR")
      });
      salvarLista("interesses", interesses);

      erro.textContent = "";
      form.hidden = true;
      document.getElementById("sucesso").hidden = false;
    } catch (e) {
      erro.textContent = e.message;
    }
  });
}
