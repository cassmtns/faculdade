/* =====================================================================
   login.js  (página login.html)
   ---------------------------------------------------------------------
   - Abas Entrar / Cadastrar
   - Cadastro rápido (RN07) e login
   - Redirecionamento de volta para onde a pessoa estava (RN08)
   - Área "Minha conta": favoritos, interesses e avaliações

   ⚠ AVISO IMPORTANTE (vale citar na apresentação):
   Guardar senha em texto puro no localStorage NUNCA deve ser feito num
   sistema real. Aqui é só para simular o fluxo, já que o projeto não
   tem servidor. No mundo real, a senha vai para o servidor e é salva
   criptografada (hash).
   ===================================================================== */

const areaAcesso = document.querySelector("#area-acesso");
const areaConta = document.querySelector("#minha-conta");
const formLogin = document.querySelector("#form-login");
const formCadastro = document.querySelector("#form-cadastro");
const abas = document.querySelectorAll(".aba");

const parametrosUrl = new URLSearchParams(location.search);
const destinoVoltar = parametrosUrl.get("voltar"); // ex.: "veiculo.html?id=3#interesse"


/* ------------- REDIRECIONAMENTO SEGURO -------------------------------
   Só aceitamos voltar para páginas do próprio site (algo como
   "pagina.html..."). Isso impede alguém de montar um link
   login.html?voltar=https://site-falso.com e usar nosso login para
   mandar a pessoa para outro lugar. */
function destinoValido(destino) {
  return destino !== null && /^[a-z]+\.html/.test(destino);
}


/* ------------- ABAS -------------------------------------------------- */
function trocarAba(nomeDaAba) {
  abas.forEach(function (aba) {
    // dataset.aba lê o atributo data-aba do HTML
    if (aba.dataset.aba === nomeDaAba) {
      aba.classList.add("ativa");
    } else {
      aba.classList.remove("ativa");
    }
  });

  formLogin.hidden = nomeDaAba !== "entrar";
  formCadastro.hidden = nomeDaAba !== "cadastro";
}

abas.forEach(function (aba) {
  aba.addEventListener("click", function () {
    trocarAba(aba.dataset.aba);
  });
});


/* ------------- SESSÃO ------------------------------------------------ */
function iniciarSessao(usuario) {
  // Guardamos na sessão só o necessário. A senha NÃO vai junto.
  const dadosDaSessao = {
    nome: usuario.nome,
    email: usuario.email,
    telefone: usuario.telefone
  };
  salvarStorage("usuarioLogado", dadosDaSessao, sessionStorage);

  // RN08: volta para a página/etapa onde a pessoa parou
  if (destinoValido(destinoVoltar)) {
    location.href = destinoVoltar;
  } else {
    location.href = "login.html"; // recarrega e mostra "Minha conta"
  }
}


/* ------------- CADASTRO ---------------------------------------------- */
const campoCadNome = document.querySelector("#cad-nome");
const campoCadEmail = document.querySelector("#cad-email");
const campoCadTelefone = document.querySelector("#cad-telefone");
const campoCadSenha = document.querySelector("#cad-senha");
const campoCadConfirmar = document.querySelector("#cad-confirmar");

campoCadTelefone.addEventListener("input", aplicarMascaraTelefone);

formCadastro.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nomeOk = validarCampo(campoCadNome, validarNomeCompleto);
  const emailOk = validarCampo(campoCadEmail, validarEmail);
  const telefoneOk = validarCampo(campoCadTelefone, validarTelefone);
  const senhaOk = validarCampo(campoCadSenha, validarSenha);
  const confirmarOk = validarCampo(campoCadConfirmar, function (valor) {
    if (valor !== campoCadSenha.value) {
      throw new Error("As senhas não são iguais.");
    }
  });

  if (!nomeOk || !emailOk || !telefoneOk || !senhaOk || !confirmarOk) {
    return;
  }

  try {
    const usuarios = lerStorage("usuarios", []);
    const email = campoCadEmail.value.trim().toLowerCase();

    // Verifica se o e-mail já existe percorrendo a lista
    for (let i = 0; i < usuarios.length; i++) {
      if (usuarios[i].email === email) {
        throw new Error("Este e-mail já está cadastrado. Use a aba Entrar.");
      }
    }

    const novoUsuario = {
      nome: campoCadNome.value.trim(),
      email: email,
      telefone: campoCadTelefone.value,
      senha: campoCadSenha.value // ⚠ só aceitável em projeto acadêmico (ver aviso no topo)
    };

    usuarios.push(novoUsuario);
    salvarStorage("usuarios", usuarios);
    iniciarSessao(novoUsuario);

  } catch (erro) {
    mostrarErro(campoCadEmail, erro.message);
  }
});


/* ------------- LOGIN ------------------------------------------------- */
const campoLoginEmail = document.querySelector("#login-email");
const campoLoginSenha = document.querySelector("#login-senha");

formLogin.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const emailOk = validarCampo(campoLoginEmail, validarEmail);
  const senhaOk = validarCampo(campoLoginSenha, function (valor) {
    validarObrigatorio(valor, "senha");
  });

  if (!emailOk || !senhaOk) {
    return;
  }

  try {
    const usuarios = lerStorage("usuarios", []);
    const email = campoLoginEmail.value.trim().toLowerCase();
    let encontrado = null;

    usuarios.forEach(function (usuario) {
      if (usuario.email === email && usuario.senha === campoLoginSenha.value) {
        encontrado = usuario;
      }
    });

    if (encontrado === null) {
      // Mensagem genérica de propósito: não contamos se o erro foi no
      // e-mail ou na senha (boa prática de segurança).
      throw new Error("E-mail ou senha incorretos.");
    }

    iniciarSessao(encontrado);

  } catch (erro) {
    mostrarErro(campoLoginSenha, erro.message);
  }
});


/* ------------- MINHA CONTA ------------------------------------------- */

// Se a lista ficou vazia, mostra uma frase no lugar.
function verificarListaVazia(lista, texto) {
  if (lista.children.length === 0) {
    lista.innerHTML = `<li class="texto-suave">${texto}</li>`;
  }
}

function mostrarFavoritos(usuario) {
  const lista = document.querySelector("#lista-favoritos");
  let favoritos = obterFavoritos(usuario.email);

  favoritos.forEach(function (id) {
    try {
      const veiculo = buscarVeiculoPorId(id);
      const li = document.createElement("li");
      li.innerHTML = `
        <a href="veiculo.html?id=${veiculo.id}">${veiculo.marca} ${veiculo.modelo} ${veiculo.ano}</a>
        <span>${formatarMoedaCurta(veiculo.preco)} | ${veiculo.status}</span>
      `;

      // Botão de remover criado com createElement para poder ligar o evento
      const botaoRemover = document.createElement("button");
      botaoRemover.type = "button";
      botaoRemover.className = "botao botao-escuro botao-pequeno";
      botaoRemover.textContent = "Remover";
      botaoRemover.addEventListener("click", function () {
        favoritos = favoritos.filter(function (idFavorito) {
          return idFavorito !== id;
        });
        salvarFavoritos(usuario.email, favoritos);
        li.remove(); // tira o item da tela na hora, sem recarregar
        verificarListaVazia(lista, "Nenhum favorito salvo.");
      });

      li.appendChild(botaoRemover);
      lista.appendChild(li);
    } catch (erro) {
      // O carro pode ter saído do estoque: ignoramos e seguimos
      console.warn(erro.message);
    }
  });

  verificarListaVazia(lista, "Nenhum favorito salvo. Use o botão ☆ na página de um veículo.");
}

function mostrarInteresses(usuario) {
  const lista = document.querySelector("#lista-interesses");
  const leads = lerStorage("leads", []);

  leads.forEach(function (lead) {
    if (lead.email !== usuario.email) {
      return; // dentro do forEach, "return" pula para o próximo item
    }
    const quantidade = lead.historico.length;
    const li = document.createElement("li");
    li.innerHTML = `
      <a href="veiculo.html?id=${lead.veiculoId}">${lead.veiculo}</a>
      <span>${formatarDataHora(lead.criadoEm)} | ${quantidade} ${quantidade === 1 ? "mensagem" : "mensagens"} | Em atendimento</span>
    `;
    lista.appendChild(li);
  });

  verificarListaVazia(lista, "Você ainda não formalizou interesse em nenhum veículo.");
}

function mostrarAvaliacoes(usuario) {
  const lista = document.querySelector("#lista-avaliacoes");
  const avaliacoes = lerStorage("avaliacoes", []);

  avaliacoes.forEach(function (avaliacao) {
    if (avaliacao.clienteEmail !== usuario.email) {
      return;
    }
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${avaliacao.marca} ${avaliacao.modelo} ${avaliacao.ano}</strong>
      <span>${formatarKm(avaliacao.km)} | ${avaliacao.estado} | Em análise</span>
    `;
    lista.appendChild(li);
  });

  verificarListaVazia(lista, "Nenhuma avaliação enviada.");
}

function mostrarMinhaConta(usuario) {
  areaAcesso.hidden = true;
  areaConta.hidden = false;
  document.querySelector("#conta-dados").textContent =
    usuario.nome + " | " + usuario.email + " | " + usuario.telefone;

  mostrarFavoritos(usuario);
  mostrarInteresses(usuario);
  mostrarAvaliacoes(usuario);

  document.querySelector("#botao-sair-conta").addEventListener("click", fazerLogout); // do geral.js
}


/* ------------- INÍCIO ------------------------------------------------ */
const usuarioAtual = obterUsuarioLogado();

if (usuarioAtual !== null) {
  mostrarMinhaConta(usuarioAtual);
} else {
  if (parametrosUrl.get("aba") === "cadastro") {
    trocarAba("cadastro");
  }
  if (destinoValido(destinoVoltar)) {
    document.querySelector("#aviso-redirecionamento").hidden = false;
  }
}
