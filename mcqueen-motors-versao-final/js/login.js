// login.js
// Cadastro, login e a área "Minha conta" (favoritos e interesses).
// Atenção: guardar senha no navegador só serve para um projeto de estudo.
// Num site real, a senha fica num servidor, criptografada.

// Salva o usuário na sessão e volta para a página onde ele estava
function entrar(conta) {
  const dadosDaSessao = { nome: conta.nome, email: conta.email, telefone: conta.telefone };
  sessionStorage.setItem("usuarioLogado", JSON.stringify(dadosDaSessao));

  const voltarPara = sessionStorage.getItem("voltarPara");
  sessionStorage.removeItem("voltarPara");

  if (voltarPara !== null) {
    window.location.href = voltarPara;
  } else {
    window.location.href = "login.html";
  }
}


// ---------- CADASTRO ----------
document.getElementById("form-cadastro").addEventListener("submit", function (evento) {
  evento.preventDefault();

  const erro = document.getElementById("erro-cadastro");
  const nome = document.getElementById("cad-nome").value;
  const email = document.getElementById("cad-email").value.toLowerCase();
  const telefone = document.getElementById("cad-telefone").value;
  const senha = document.getElementById("cad-senha").value;

  try {
    validarNome(nome);
    validarEmail(email);
    validarTelefone(telefone);
    if (senha.length < 6) {
      throw new Error("A senha precisa ter pelo menos 6 caracteres.");
    }

    const usuarios = lerLista("usuarios");
    for (let i = 0; i < usuarios.length; i++) {
      if (usuarios[i].email === email) {
        throw new Error("Este e-mail já está cadastrado.");
      }
    }

    const novaConta = { nome: nome, email: email, telefone: telefone, senha: senha };
    usuarios.push(novaConta);
    salvarLista("usuarios", usuarios);
    entrar(novaConta);
  } catch (e) {
    erro.textContent = e.message;
  }
});


// ---------- LOGIN ----------
document.getElementById("form-login").addEventListener("submit", function (evento) {
  evento.preventDefault();

  const email = document.getElementById("login-email").value.toLowerCase();
  const senha = document.getElementById("login-senha").value;
  const usuarios = lerLista("usuarios");
  let encontrado = null;

  usuarios.forEach(function (conta) {
    if (conta.email === email && conta.senha === senha) {
      encontrado = conta;
    }
  });

  if (encontrado === null) {
    document.getElementById("erro-login").textContent = "E-mail ou senha incorretos.";
  } else {
    entrar(encontrado);
  }
});


// ---------- MINHA CONTA ----------
if (usuario !== null) {
  document.getElementById("area-acesso").hidden = true;
  document.getElementById("minha-conta").hidden = false;
  document.getElementById("dados-conta").textContent = usuario.nome + " | " + usuario.email;

  mostrarFavoritos();
  mostrarInteresses();
}

function mostrarFavoritos() {
  const lista = document.getElementById("lista-favoritos");
  const chave = "favoritos_" + usuario.email;
  let favoritos = lerLista(chave);

  if (favoritos.length === 0) {
    lista.innerHTML = "<li>Nenhum favorito salvo.</li>";
  }

  favoritos.forEach(function (id) {
    const carro = buscarCarro(id);
    const li = document.createElement("li");
    li.innerHTML = `<a href="veiculo.html?id=${carro.id}">${carro.marca} ${carro.modelo}</a> ${formatarPreco(carro.preco)} `;

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Remover";
    botaoRemover.className = "botao botao-escuro";
    botaoRemover.addEventListener("click", function () {
      favoritos = favoritos.filter(function (item) { return item !== id; });
      salvarLista(chave, favoritos);
      li.remove(); // tira o item da tela
    });

    li.appendChild(botaoRemover);
    lista.appendChild(li);
  });
}

function mostrarInteresses() {
  const lista = document.getElementById("lista-interesses");
  const interesses = lerLista("interesses");

  interesses.forEach(function (item) {
    if (item.email === usuario.email) {
      const li = document.createElement("li");
      li.textContent = item.veiculo + " | enviado em " + item.data;
      lista.appendChild(li);
    }
  });

  if (lista.children.length === 0) {
    lista.innerHTML = "<li>Nenhum interesse enviado.</li>";
  }
}
