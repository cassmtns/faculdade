/* =====================================================================
   dados.js
   ---------------------------------------------------------------------
   Aqui fica o "banco de dados" do site: um ARRAY de OBJETOS.

   - Array  = lista ordenada de itens, escrita entre colchetes [ ].
   - Objeto = conjunto de pares "propriedade: valor", entre chaves { }.

   Cada objeto abaixo representa UM veículo do estoque. Como o projeto
   é só front-end (sem servidor), os dados ficam fixos neste arquivo.
   Num sistema real, eles viriam de um banco de dados pelo painel
   administrativo.

   Usamos "const" porque a variável "veiculos" nunca vai receber outro
   array. (Os itens de dentro até poderiam mudar, mas a referência não.)

   Para TROCAR AS FOTOS: salve as fotos reais em img/carros/ com o mesmo
   nome e troque a extensão aqui (ex.: "porsche-macan-gts-1.jpg").
   ===================================================================== */

const veiculos = [
  {
    id: 1,
    marca: "Porsche",
    modelo: "Macan GTS",
    versao: "2.9 V6 Bi-Turbo PDK AWD",
    categoria: "SUV",
    ano: 2024,
    km: 12400,
    cambio: "PDK",
    combustivel: "Gasolina",
    cor: "Cinza Vulcano",
    preco: 619900,
    status: "Disponível",          // Disponível | Reservado | Vendido
    dataEntrada: "2026-11-28",     // usada para ordenar os "recém-chegados"
    dataVenda: null,               // só é preenchida quando o carro é vendido
    selos: ["Laudo Aprovado", "Único Dono", "Revisões na Concessionária"],
    opcionais: ["Teto solar panorâmico", "Bancos em couro com ventilação", "Som Bose", "Piloto automático adaptativo", "Câmera 360°"],
    historico: "Revisões feitas na concessionária Porsche. Sem sinistro. Laudo cautelar 100% aprovado.",
    fotos: [
      "img/carros/porsche-macan-gts-1.svg",
      "img/carros/porsche-macan-gts-2.svg",
      "img/carros/porsche-macan-gts-3.svg",
      "img/carros/porsche-macan-gts-4.svg",
      "img/carros/porsche-macan-gts-5.svg"
    ]
  },
  {
    id: 2,
    marca: "BMW",
    modelo: "320i M Sport",
    versao: "2.0 16V Turbo ActiveFlex",
    categoria: "Sedã",
    ano: 2025,
    km: 9800,
    cambio: "Automático",
    combustivel: "Flex",
    cor: "Branco Alpino",
    preco: 319900,
    status: "Disponível",
    dataEntrada: "2026-11-25",
    dataVenda: null,
    selos: ["Laudo Aprovado", "Único Dono"],
    opcionais: ["Pacote M Sport", "Faróis Full LED", "Central multimídia 14,9\"", "Carregador por indução"],
    historico: "Veículo com garantia de fábrica até 2027. Todas as revisões em dia.",
    fotos: [
      "img/carros/bmw-320i-m-sport-1.svg",
      "img/carros/bmw-320i-m-sport-2.svg",
      "img/carros/bmw-320i-m-sport-3.svg",
      "img/carros/bmw-320i-m-sport-4.svg",
      "img/carros/bmw-320i-m-sport-5.svg"
    ]
  },
  {
    id: 3,
    marca: "Audi",
    modelo: "Q5 S-Line",
    versao: "2.0 TFSI S-Tronic Quattro",
    categoria: "SUV",
    ano: 2024,
    km: 18200,
    cambio: "S-Tronic",
    combustivel: "Gasolina",
    cor: "Cinza Daytona",
    preco: 338900,
    status: "Disponível",
    dataEntrada: "2026-11-20",
    dataVenda: null,
    selos: ["Laudo Aprovado", "Único Dono"],
    opcionais: ["Tração Quattro", "Virtual Cockpit", "Porta-malas elétrico", "Bancos esportivos S-Line"],
    historico: "Revisões na rede Audi. Pneus novos. Laudo cautelar aprovado.",
    fotos: [
      "img/carros/audi-q5-s-line-1.svg",
      "img/carros/audi-q5-s-line-2.svg",
      "img/carros/audi-q5-s-line-3.svg",
      "img/carros/audi-q5-s-line-4.svg",
      "img/carros/audi-q5-s-line-5.svg"
    ]
  },
  {
    id: 4,
    marca: "Toyota",
    modelo: "Corolla Altis Hybrid",
    versao: "1.8 VVT-i Hybrid Flex CVT",
    categoria: "Intermediário",
    ano: 2024,
    km: 8300,
    cambio: "CVT",
    combustivel: "Híbrido",
    cor: "Prata Supernova",
    preco: 176900,
    status: "Disponível",
    dataEntrada: "2026-11-18",
    dataVenda: null,
    selos: ["Laudo Aprovado", "Único Dono"],
    opcionais: ["Toyota Safety Sense", "Ar digital de duas zonas", "Android Auto e Apple CarPlay"],
    historico: "Carro de uso urbano, baixa quilometragem, revisões Toyota.",
    fotos: [
      "img/carros/toyota-corolla-altis-1.svg",
      "img/carros/toyota-corolla-altis-2.svg",
      "img/carros/toyota-corolla-altis-3.svg",
      "img/carros/toyota-corolla-altis-4.svg",
      "img/carros/toyota-corolla-altis-5.svg"
    ]
  },
  {
    id: 5,
    marca: "Mercedes-Benz",
    modelo: "C300 AMG Line",
    versao: "2.0 Turbo EQ Boost",
    categoria: "Premium",
    ano: 2023,
    km: 22000,
    cambio: "Automático",
    combustivel: "Gasolina",
    cor: "Azul Cavansita",
    preco: 389900,
    status: "Reservado",           // exemplo de carro reservado (RN02)
    dataEntrada: "2026-11-10",
    dataVenda: null,
    selos: ["Laudo Aprovado", "Revisões na Concessionária"],
    opcionais: ["Pacote AMG Line", "Head-up display", "Iluminação ambiente 64 cores", "Som Burmester"],
    historico: "Segundo dono. Revisões na rede Mercedes-Benz.",
    fotos: [
      "img/carros/mercedes-c300-1.svg",
      "img/carros/mercedes-c300-2.svg",
      "img/carros/mercedes-c300-3.svg",
      "img/carros/mercedes-c300-4.svg",
      "img/carros/mercedes-c300-5.svg"
    ]
  },
  {
    id: 6,
    marca: "Volvo",
    modelo: "XC60 Recharge",
    versao: "T8 Ultimate Híbrido Plug-in",
    categoria: "SUV",
    ano: 2023,
    km: 31000,
    cambio: "Automático",
    combustivel: "Híbrido",
    cor: "Vermelho Fusion",
    preco: 349900,
    status: "Disponível",
    dataEntrada: "2026-11-05",
    dataVenda: null,
    selos: ["Laudo Aprovado"],
    opcionais: ["Pilot Assist", "Som Bowers & Wilkins", "Suspensão a ar", "Teto panorâmico"],
    historico: "Revisões Volvo em dia. Bateria com garantia de 8 anos.",
    fotos: [
      "img/carros/volvo-xc60-1.svg",
      "img/carros/volvo-xc60-2.svg",
      "img/carros/volvo-xc60-3.svg",
      "img/carros/volvo-xc60-4.svg",
      "img/carros/volvo-xc60-5.svg"
    ]
  },
  {
    id: 7,
    marca: "Honda",
    modelo: "Civic Touring",
    versao: "1.5 Turbo CVT",
    categoria: "Sedã",
    ano: 2022,
    km: 34000,
    cambio: "CVT",
    combustivel: "Gasolina",
    cor: "Branco Tafetá",
    preco: 159900,
    status: "Vendido",             // vendido há poucos dias: aparece com tarja (RN04)
    dataEntrada: "2026-10-15",
    dataVenda: "2026-12-01",
    selos: ["Laudo Aprovado", "Único Dono"],
    opcionais: ["Honda Sensing", "Teto solar", "Bancos em couro"],
    historico: "Único dono, revisões Honda.",
    fotos: [
      "img/carros/honda-civic-touring-1.svg",
      "img/carros/honda-civic-touring-2.svg",
      "img/carros/honda-civic-touring-3.svg",
      "img/carros/honda-civic-touring-4.svg",
      "img/carros/honda-civic-touring-5.svg"
    ]
  },
  {
    id: 8,
    marca: "Volkswagen",
    modelo: "Jetta GLI",
    versao: "2.0 350 TSI DSG",
    categoria: "Sedã",
    ano: 2023,
    km: 27000,
    cambio: "DSG",
    combustivel: "Gasolina",
    cor: "Azul Atlantic",
    preco: 189900,
    status: "Disponível",
    dataEntrada: "2026-11-01",
    dataVenda: null,
    selos: ["Laudo Aprovado"],
    opcionais: ["Painel digital", "Som Beats", "Faróis full LED"],
    historico: "Revisões na rede VW. Sem sinistro.",
    fotos: [
      "img/carros/vw-jetta-gli-1.svg",
      "img/carros/vw-jetta-gli-2.svg",
      "img/carros/vw-jetta-gli-3.svg",
      "img/carros/vw-jetta-gli-4.svg",
      "img/carros/vw-jetta-gli-5.svg"
    ]
  },
  {
    id: 9,
    marca: "Land Rover",
    modelo: "Range Rover Evoque",
    versao: "2.0 P250 R-Dynamic SE",
    categoria: "Premium",
    ano: 2022,
    km: 41000,
    cambio: "Automático",
    combustivel: "Gasolina",
    cor: "Cinza Eiger",
    preco: 289900,
    status: "Vendido",             // vendido há mais de 15 dias: NÃO aparece (RN04)
    dataEntrada: "2026-09-10",
    dataVenda: "2026-10-20",
    selos: ["Laudo Aprovado"],
    opcionais: ["Teto panorâmico", "Câmera 360°"],
    historico: "Segundo dono.",
    fotos: [
      "img/carros/range-rover-evoque-1.svg",
      "img/carros/range-rover-evoque-2.svg",
      "img/carros/range-rover-evoque-3.svg",
      "img/carros/range-rover-evoque-4.svg",
      "img/carros/range-rover-evoque-5.svg"
    ]
  }
];


/* ---------------------------------------------------------------------
   buscarVeiculoPorId(id)
   Percorre o array com um laço FOR clássico até achar o veículo com o
   id pedido. Se não achar, LANÇA um erro com "throw".

   Por que lançar erro em vez de devolver null? Porque assim quem chama
   a função é obrigado a tratar o problema com try/catch (ver veiculo.js).
   --------------------------------------------------------------------- */
function buscarVeiculoPorId(id) {
  const idNumerico = Number(id); // o id que vem da URL é texto ("3"), convertemos para número (3)

  for (let i = 0; i < veiculos.length; i++) {
    if (veiculos[i].id === idNumerico) {
      return veiculos[i]; // achou: devolve o objeto e a função para aqui
    }
  }

  // se o laço terminou sem "return", o veículo não existe
  throw new Error("Veículo não encontrado (id " + id + ").");
}


/* ---------------------------------------------------------------------
   veiculoVisivelNaVitrine(veiculo)  →  regra de negócio RN04
   - Disponível e Reservado: sempre aparecem.
   - Vendido: aparece por até 15 dias depois da data da venda (com tarja),
     depois disso é "arquivado" e some da vitrine.
   Devolve true (mostra) ou false (esconde).
   --------------------------------------------------------------------- */
function veiculoVisivelNaVitrine(veiculo) {
  if (veiculo.status !== "Vendido") {
    return true;
  }
  const dias = diasDesde(veiculo.dataVenda); // função da biblioteca.js
  return dias <= 15;
}


/* ---------------------------------------------------------------------
   valoresUnicos(propriedade)
   Devolve a lista SEM REPETIÇÃO de uma propriedade dos veículos.
   Ex.: valoresUnicos("marca") → ["Audi", "BMW", "Honda", ...]
   Usada para montar as opções dos filtros automaticamente: se
   cadastrarem uma marca nova no array, ela aparece no filtro sozinha.

   veiculo[propriedade] é a "notação de colchetes": permite acessar uma
   propriedade cujo nome está guardado numa variável.
   veiculo["marca"] é o mesmo que veiculo.marca.
   --------------------------------------------------------------------- */
function valoresUnicos(propriedade) {
  const lista = [];

  veiculos.forEach(function (veiculo) {
    const valor = veiculo[propriedade];
    if (!lista.includes(valor)) { // includes: "a lista já tem esse valor?"
      lista.push(valor);
    }
  });

  return lista.sort(); // sort() sem parâmetro ordena em ordem alfabética
}
