// avalie.js
// Formulário de avaliação do carro usado (exige login para enviar).

const formAvaliacao = document.getElementById("form-avaliacao");

formAvaliacao.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const erro = document.getElementById("erro-avaliacao");

  const marca = document.getElementById("av-marca").value;
  const modelo = document.getElementById("av-modelo").value;
  const versao = document.getElementById("av-versao").value;
  const ano = Number(document.getElementById("av-ano").value);
  const km = Number(document.getElementById("av-km").value);
  const estado = document.getElementById("av-estado").value;
  const placa = document.getElementById("av-placa").value.toUpperCase();

  try {
    validarObrigatorio(marca, "marca");
    validarObrigatorio(modelo, "modelo");
    validarObrigatorio(versao, "versão");

    if (isNaN(ano) || ano < 1980 || ano > 2027) {
      throw new Error("Digite um ano entre 1980 e 2027.");
    }
    if (document.getElementById("av-km").value === "" || km < 0) {
      throw new Error("Digite a quilometragem.");
    }
    if (estado === "") {
      throw new Error("Escolha o estado geral do carro.");
    }
    if (placa.length !== 7) {
      throw new Error("A placa deve ter 7 caracteres, sem traço. Ex.: ABC1D23");
    }

    if (usuario === null) {
      irParaLogin();
      return;
    }

    // Carro com mais de 10 anos ou mais de 150.000 km recebe avaliação especial
    const idade = new Date().getFullYear() - ano;
    const tipo = (idade > 10 || km > 150000) ? "Avaliação especial" : "Padrão";

    const avaliacoes = lerLista("avaliacoes");
    avaliacoes.push({
      email: usuario.email,
      marca: marca,
      modelo: modelo,
      versao: versao,
      ano: ano,
      km: km,
      estado: estado,
      placa: placa,
      tipo: tipo
    });
    salvarLista("avaliacoes", avaliacoes);

    erro.textContent = "";
    formAvaliacao.reset();
    document.getElementById("sucesso").hidden = false;
  } catch (e) {
    erro.textContent = e.message;
  }
});
