/* =====================================================================
   veiculo.js  (página veiculo.html)
   ---------------------------------------------------------------------
   É a página mais completa do site. Ela:
   1. Lê o id da URL e busca o veículo (com try/catch/finally)
   2. Preenche fotos, preço, ficha técnica, opcionais...
   3. Aplica as regras de status (RN03 e RN04)
   4. Favoritos (exige login, RN06)
   5. Formulário de interesse: validação (RN09), login obrigatório
      com retorno ao mesmo ponto (RN08), anexa simulação (RN14) e
      evita leads duplicados em 24 h (RN10)
   ===================================================================== */


/* ------------- ELEMENTOS DA PÁGINA ----------------------------------- */
const elCarregando = document.querySelector("#carregando");
const elErro = document.querySelector("#erro-veiculo");
const elDetalhes = document.querySelector("#detalhes-veiculo");

const botaoInteresse = document.querySelector("#botao-interesse");
const botaoVisita = document.querySelector("#botao-visita");
const botaoSimular = document.querySelector("#botao-simular");
const botaoFavorito = document.querySelector("#botao-favorito");
const botaoWhatsapp = document.querySelector("#botao-whatsapp");

const formInteresse = document.querySelector("#form-interesse");
const campoNome = document.querySelector("#lead-nome");
const campoTelefone = document.querySelector("#lead-telefone");
const campoEmail = document.querySelector("#lead-email");
const campoVeiculo = document.querySelector("#lead-veiculo");
const campoTroca = document.querySelector("#lead-troca");
const campoPreferencia = document.querySelector("#lead-preferencia");
const campoMensagem = document.querySelector("#lead-mensagem");

// "let" porque o valor só é definido depois, dentro do try.
let veiculo = null;
const usuario = obterUsuarioLogado();


/* =====================================================================
   1. CARREGAR O VEÍCULO
   try     → tenta executar; se algo lançar erro, pula para o catch
   catch   → trata o erro (mostra a mensagem na tela)
   finally → roda SEMPRE, dando certo ou errado (tira o "Carregando...")
   ===================================================================== */
try {
  const id = new URLSearchParams(location.search).get("id");

  if (id === null) {
    throw new Error("Nenhum veículo foi informado no endereço da página.");
  }

  veiculo = buscarVeiculoPorId(id); // lança erro se o id não existir

  if (!veiculoVisivelNaVitrine(veiculo)) {
    throw new Error("Este veículo já foi vendido e saiu da vitrine.");
  }

  preencherPagina(veiculo);
  configurarAcoes(veiculo);
  configurarFormulario(veiculo);
  elDetalhes.hidden = false;

} catch (erro) {
  document.querySelector("#erro-texto").textContent = erro.message;
  elErro.hidden = false;

} finally {
  elCarregando.remove(); // remove o parágrafo "Carregando..." do HTML
}


/* =====================================================================
   2. PREENCHER A PÁGINA
   ===================================================================== */
function preencherPagina(veiculo) {
  const titulo = veiculo.marca + " " + veiculo.modelo;

  document.title = titulo + " | McQueen Motors"; // muda o texto da aba
  document.querySelector("#trilha-nome").textContent = titulo;
  document.querySelector("#det-marca").textContent = veiculo.marca;
  document.querySelector("#det-titulo").textContent = titulo;
  document.querySelector("#det-versao").textContent = veiculo.versao;
  document.querySelector("#det-preco").textContent = formatarMoeda(veiculo.preco);
  document.querySelector("#det-historico").textContent = veiculo.historico;

  // Selo de status (Disponível / Reservado / Vendido) com a cor certa
  const seloStatus = document.querySelector("#status-detalhe");
  seloStatus.textContent = "● " + veiculo.status;
  seloStatus.classList.add(classeDoStatus(veiculo.status)); // função do geral.js

  // Selos de procedência
  const areaSelos = document.querySelector("#det-selos");
  veiculo.selos.forEach(function (selo) {
    const span = document.createElement("span");
    span.className = "selo";
    span.textContent = selo;
    areaSelos.appendChild(span);
  });

  montarGaleria(veiculo);
  montarFichaTecnica(veiculo);

  // Lista de opcionais
  const listaOpcionais = document.querySelector("#lista-opcionais");
  veiculo.opcionais.forEach(function (opcional) {
    const li = document.createElement("li");
    li.textContent = opcional;
    listaOpcionais.appendChild(li);
  });
}

// GALERIA: cria uma miniatura para cada foto. Ao clicar numa
// miniatura, a foto grande muda para ela.
function montarGaleria(veiculo) {
  const fotoPrincipal = document.querySelector("#foto-principal");
  const areaMiniaturas = document.querySelector("#miniaturas");

  fotoPrincipal.src = veiculo.fotos[0];
  fotoPrincipal.alt = veiculo.marca + " " + veiculo.modelo;

  for (let i = 0; i < veiculo.fotos.length; i++) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "miniatura";
    if (i === 0) {
      botao.classList.add("selecionada"); // a primeira começa marcada
    }
    botao.innerHTML = `<img src="${veiculo.fotos[i]}" alt="Foto ${i + 1}">`;

    botao.addEventListener("click", function () {
      fotoPrincipal.src = veiculo.fotos[i];

      // tira a marcação de todas e coloca só na clicada
      document.querySelectorAll(".miniatura").forEach(function (m) {
        m.classList.remove("selecionada");
      });
      botao.classList.add("selecionada");
    });

    areaMiniaturas.appendChild(botao);
  }
}

// FICHA TÉCNICA: um array de pares [rótulo, valor] percorrido com forEach.
// Cada par vira um <dt> (termo) e um <dd> (descrição).
function montarFichaTecnica(veiculo) {
  const ficha = document.querySelector("#ficha-tecnica");

  const linhas = [
    ["Marca", veiculo.marca],
    ["Modelo", veiculo.modelo],
    ["Versão / motor", veiculo.versao],
    ["Ano", veiculo.ano],
    ["Quilometragem", formatarKm(veiculo.km)],
    ["Câmbio", veiculo.cambio],
    ["Combustível", veiculo.combustivel],
    ["Cor", veiculo.cor],
    ["Categoria", veiculo.categoria],
    ["Status", veiculo.status]
  ];

  linhas.forEach(function (linha) {
    const div = document.createElement("div");
    div.innerHTML = `<dt>${linha[0]}</dt><dd>${linha[1]}</dd>`;
    ficha.appendChild(div);
  });
}


/* =====================================================================
   3. BOTÕES DE AÇÃO + REGRAS DE STATUS
   ===================================================================== */
function configurarAcoes(veiculo) {
  const titulo = veiculo.marca + " " + veiculo.modelo;

  // Link do WhatsApp já com mensagem pronta
  botaoWhatsapp.href = linkWhatsApp("Olá! Tenho interesse no " + titulo + " " + veiculo.ano + " (código " + veiculo.id + ").");

  // Simular financiamento já com este carro selecionado
  botaoSimular.href = "financiamento.html?id=" + veiculo.id;

  // RN03 e RN04: só carros "Disponível" aceitam novas propostas
  const aceitaPropostas = veiculo.status === "Disponível";

  if (!aceitaPropostas) {
    const aviso = document.querySelector("#aviso-indisponivel");
    botaoInteresse.disabled = true;
    botaoVisita.disabled = true;

    if (veiculo.status === "Vendido") {
      document.querySelector("#tarja-detalhe").hidden = false;
      botaoSimular.classList.add("desabilitado"); // <a> não tem "disabled", então usamos uma classe CSS
      botaoSimular.removeAttribute("href");
      aviso.textContent = "Este veículo já foi vendido. Veja outras opções no estoque.";
    } else {
      aviso.textContent = "Veículo reservado: novas propostas ficam bloqueadas por até 48 h. Salve nos favoritos para acompanhar.";
    }
    aviso.hidden = false;
  }

  // "Tenho interesse": leva até o formulário (pedindo login se precisar)
  botaoInteresse.addEventListener("click", function () {
    irParaFormulario();
  });

  // "Agendar visita": igual, mas já marca a preferência "Visita presencial"
  botaoVisita.addEventListener("click", function () {
    campoPreferencia.value = "Visita presencial";
    irParaFormulario();
  });

  // FAVORITOS
  atualizarBotaoFavorito();
  botaoFavorito.addEventListener("click", alternarFavorito);
}

function irParaFormulario() {
  // Colocar "#interesse" na URL faz a página rolar até o formulário e,
  // se precisar de login, esse "#interesse" vai junto no redirecionamento.
  location.hash = "interesse";
  if (exigirLogin()) {
    campoNome.focus();
  }
}

function atualizarBotaoFavorito() {
  if (usuario === null) {
    return;
  }
  const favoritos = obterFavoritos(usuario.email);
  const ehFavorito = favoritos.includes(veiculo.id);
  botaoFavorito.textContent = ehFavorito ? "★ Salvo nos favoritos" : "☆ Salvar nos favoritos";
}

function alternarFavorito() {
  if (!exigirLogin()) {
    return; // foi redirecionado para o login
  }

  let favoritos = obterFavoritos(usuario.email);

  if (favoritos.includes(veiculo.id)) {
    // filter mantém todos os ids, MENOS o deste veículo (ou seja, remove)
    favoritos = favoritos.filter(function (id) {
      return id !== veiculo.id;
    });
    mostrarAviso("Removido dos favoritos.");
  } else {
    favoritos.push(veiculo.id);
    mostrarAviso("Salvo nos favoritos! Veja em Minha conta.");
  }

  salvarFavoritos(usuario.email, favoritos);
  atualizarBotaoFavorito();
}


/* =====================================================================
   4. FORMULÁRIO DE INTERESSE (LEAD)
   ===================================================================== */
function configurarFormulario(veiculo) {
  const bloqueado = document.querySelector("#interesse-bloqueado");
  const semLogin = document.querySelector("#interesse-sem-login");

  // Carro reservado/vendido: não mostra formulário
  if (veiculo.status !== "Disponível") {
    bloqueado.textContent = "Este veículo não está recebendo novas propostas no momento.";
    bloqueado.hidden = false;
    return;
  }

  // Ninguém logado: mostra o convite para entrar
  if (usuario === null) {
    semLogin.hidden = false;
    document.querySelector("#botao-fazer-login").addEventListener("click", irParaFormulario);
    return;
  }

  // Logado: mostra o formulário já preenchido com os dados da conta
  formInteresse.hidden = false;
  campoNome.value = usuario.nome;
  campoEmail.value = usuario.email;
  campoTelefone.value = usuario.telefone;
  campoVeiculo.value = veiculo.marca + " " + veiculo.modelo + " " + veiculo.ano;

  mostrarSimulacaoAnexada();

  // Máscara de telefone enquanto digita (função da biblioteca.js)
  campoTelefone.addEventListener("input", aplicarMascaraTelefone);
  formInteresse.addEventListener("submit", enviarInteresse);
}

// RN14: se a pessoa veio do simulador, mostramos os valores simulados.
// Eles foram guardados no sessionStorage pelo financiamento.js.
function mostrarSimulacaoAnexada() {
  const simulacao = lerStorage("simulacaoPendente", null, sessionStorage);

  if (simulacao === null || simulacao.veiculoId !== veiculo.id) {
    return; // não tem simulação, ou é de outro carro
  }

  const caixa = document.querySelector("#simulacao-anexada");
  caixa.innerHTML = `
    <strong>Simulação anexada ao seu pedido:</strong>
    entrada de ${formatarMoeda(simulacao.entrada)} +
    ${simulacao.prazo}x de ${formatarMoeda(simulacao.parcela)}.
    <br><small>Valores estimados, sujeitos à aprovação de crédito.</small>
  `;
  caixa.hidden = false;
}

function enviarInteresse(evento) {
  // Por padrão, enviar um <form> recarrega a página. preventDefault impede isso.
  evento.preventDefault();

  const botaoEnviar = document.querySelector("#botao-enviar-interesse");

  // Valida campo por campo (validarCampo está na biblioteca.js).
  // Validamos todos antes de decidir, para mostrar TODOS os erros de uma vez.
  const nomeOk = validarCampo(campoNome, validarNomeCompleto);
  const telefoneOk = validarCampo(campoTelefone, validarTelefone);
  const emailOk = validarCampo(campoEmail, validarEmail);
  // validarObrigatorio precisa de 2 parâmetros, então "embrulhamos" numa função anônima
  const veiculoOk = validarCampo(campoVeiculo, function (valor) {
    validarObrigatorio(valor, "veículo de interesse");
  });

  try {
    if (!nomeOk || !telefoneOk || !emailOk || !veiculoOk) {
      throw new Error("Corrija os campos destacados em vermelho.");
    }

    botaoEnviar.disabled = true; // evita clique duplo
    botaoEnviar.textContent = "Enviando...";

    const resultado = registrarLead({
      veiculoId: veiculo.id,
      veiculo: campoVeiculo.value,
      nome: campoNome.value.trim(),
      telefone: campoTelefone.value,
      email: campoEmail.value.trim().toLowerCase(),
      troca: campoTroca.value,
      preferencia: campoPreferencia.value,
      mensagem: campoMensagem.value.trim(),
      simulacao: lerStorage("simulacaoPendente", null, sessionStorage)
    });

    mostrarSucesso(resultado);

  } catch (erro) {
    mostrarAviso(erro.message, "erro");

  } finally {
    // Roda sempre: devolve o botão ao normal, deu certo ou não
    botaoEnviar.disabled = false;
    botaoEnviar.textContent = "Enviar interesse";
  }
}

// RN10: mesmo cliente (e-mail OU telefone) + mesmo carro + menos de
// 24 h → não cria lead novo, só acrescenta a mensagem no histórico.
// Devolve "novo" ou "atualizado".
function registrarLead(dados) {
  const leads = lerStorage("leads", []);
  const VINTE_QUATRO_HORAS = 24 * 60 * 60 * 1000; // em milissegundos
  let leadExistente = null;

  leads.forEach(function (lead) {
    const mesmoCliente = lead.email === dados.email || lead.telefone === dados.telefone;
    const mesmoVeiculo = lead.veiculoId === dados.veiculoId;
    const dentroDoPrazo = Date.now() - lead.criadoEm < VINTE_QUATRO_HORAS;

    if (mesmoCliente && mesmoVeiculo && dentroDoPrazo) {
      leadExistente = lead;
    }
  });

  const novaMensagem = {
    data: Date.now(),
    texto: dados.mensagem || "(sem mensagem)",
    preferencia: dados.preferencia
  };

  if (leadExistente !== null) {
    // Como "leadExistente" aponta para o MESMO objeto que está dentro do
    // array "leads", alterar um altera o outro. Depois é só salvar.
    leadExistente.historico.push(novaMensagem);
    salvarStorage("leads", leads);
    return "atualizado";
  }

  const novoLead = {
    id: Date.now(), // número único simples (milissegundos desde 1970)
    criadoEm: Date.now(),
    veiculoId: dados.veiculoId,
    veiculo: dados.veiculo,
    nome: dados.nome,
    telefone: dados.telefone,
    email: dados.email,
    troca: dados.troca,
    simulacao: dados.simulacao,
    historico: [novaMensagem]
  };

  leads.push(novoLead);
  salvarStorage("leads", leads);

  // A simulação já foi usada neste pedido, então apagamos
  sessionStorage.removeItem("simulacaoPendente");

  // RN11 (envio para CRM via API) precisaria de um servidor.
  // Aqui só registramos no console para demonstrar.
  console.log("Novo lead registrado (seria enviado ao CRM):", novoLead);

  return "novo";
}

function mostrarSucesso(resultado) {
  const caixa = document.querySelector("#interesse-enviado");

  const textoPrincipal = resultado === "novo"
    ? "Interesse registrado! Nossa equipe vai entrar em contato em breve."
    : "Você já tinha um pedido para este carro nas últimas 24 h. Anexamos sua nova mensagem ao mesmo atendimento.";

  const mensagemWhats = "Olá! Acabei de registrar interesse no " + campoVeiculo.value +
                        " pelo site. Meu nome é " + campoNome.value.trim() + ".";

  caixa.innerHTML = `
    <p><strong>${textoPrincipal}</strong></p>
    <p>Quer agilizar? Envie também pelo WhatsApp:</p>
    <a class="botao botao-whatsapp" target="_blank" rel="noopener" href="${linkWhatsApp(mensagemWhats)}">Enviar pelo WhatsApp</a>
  `;
  caixa.hidden = false;
  campoMensagem.value = "";
  document.querySelector("#simulacao-anexada").hidden = true;
  mostrarAviso("Pedido enviado com sucesso!");
}
