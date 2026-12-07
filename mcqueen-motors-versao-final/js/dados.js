// dados.js
// Lista (array) com todos os carros da loja. Cada carro é um objeto.
// Status possíveis: "Disponível", "Reservado" ou "Vendido".

const carros = [
  {
    id: 1,
    marca: "Porsche",
    modelo: "Macan GTS",
    versao: "2.9 V6 Bi-Turbo PDK",
    categoria: "SUV",
    ano: 2024,
    km: 12400,
    cambio: "Automático",
    combustivel: "Gasolina",
    cor: "Branco",
    preco: 619900,
    status: "Disponível",
    foto: "img/carros/porsche-macan-gts.jpg",
    selos: ["Laudo Aprovado", "Único Dono", "Revisões na Concessionária"],
    opcionais: ["Teto solar panorâmico", "Bancos em couro", "Som Bose", "Câmera 360°"]
  },
  {
    id: 2,
    marca: "BMW",
    modelo: "320i M Sport",
    versao: "2.0 Turbo ActiveFlex",
    categoria: "Sedã",
    ano: 2025,
    km: 9800,
    cambio: "Automático",
    combustivel: "Flex",
    cor: "Branco",
    preco: 319900,
    status: "Disponível",
    foto: "img/carros/bmw-320i-m-sport.jpg",
    selos: ["Laudo Aprovado", "Único Dono"],
    opcionais: ["Pacote M Sport", "Faróis Full LED", "Carregador por indução"]
  },
  {
    id: 3,
    marca: "Audi",
    modelo: "Q5 S-Line",
    versao: "2.0 TFSI Quattro",
    categoria: "SUV",
    ano: 2024,
    km: 18200,
    cambio: "Automático",
    combustivel: "Gasolina",
    cor: "Cinza",
    preco: 338900,
    status: "Disponível",
    foto: "img/carros/audi-q5-s-line.jpg",
    selos: ["Laudo Aprovado", "Único Dono"],
    opcionais: ["Tração Quattro", "Painel digital", "Porta-malas elétrico"]
  },
  {
    id: 4,
    marca: "Toyota",
    modelo: "Corolla Altis Hybrid",
    versao: "1.8 Hybrid CVT",
    categoria: "Intermediário",
    ano: 2024,
    km: 8300,
    cambio: "CVT",
    combustivel: "Híbrido",
    cor: "Prata",
    preco: 176900,
    status: "Disponível",
    foto: "img/carros/toyota-corolla-altis.jpg",
    selos: ["Laudo Aprovado", "Único Dono"],
    opcionais: ["Piloto automático adaptativo", "Ar digital", "Android Auto e CarPlay"]
  },
  {
    id: 5,
    marca: "Mercedes-Benz",
    modelo: "C300 AMG Line",
    versao: "2.0 Turbo",
    categoria: "Premium",
    ano: 2023,
    km: 22000,
    cambio: "Automático",
    combustivel: "Gasolina",
    cor: "Azul",
    preco: 389900,
    status: "Reservado",
    foto: "img/carros/mercedes-c300.jpg",
    selos: ["Laudo Aprovado", "Revisões na Concessionária"],
    opcionais: ["Pacote AMG Line", "Head-up display", "Som Burmester"]
  },
  {
    id: 6,
    marca: "Volvo",
    modelo: "XC60 Recharge",
    versao: "T8 Híbrido Plug-in",
    categoria: "SUV",
    ano: 2023,
    km: 31000,
    cambio: "Automático",
    combustivel: "Híbrido",
    cor: "Preto",
    preco: 349900,
    status: "Disponível",
    foto: "img/carros/volvo-xc60.jpg",
    selos: ["Laudo Aprovado"],
    opcionais: ["Piloto assistido", "Suspensão a ar", "Teto panorâmico"]
  },
  {
    id: 7,
    marca: "Volkswagen",
    modelo: "Jetta GLI",
    versao: "2.0 350 TSI",
    categoria: "Sedã",
    ano: 2023,
    km: 27000,
    cambio: "Automático",
    combustivel: "Gasolina",
    cor: "Vermelho",
    preco: 189900,
    status: "Disponível",
    foto: "img/carros/vw-jetta-gli.jpg",
    selos: ["Laudo Aprovado"],
    opcionais: ["Painel digital", "Som Beats", "Faróis full LED"]
  },
  {
    id: 8,
    marca: "Honda",
    modelo: "Civic Touring",
    versao: "1.5 Turbo CVT",
    categoria: "Sedã",
    ano: 2022,
    km: 34000,
    cambio: "CVT",
    combustivel: "Gasolina",
    cor: "Vermelho",
    preco: 159900,
    status: "Vendido", // vendido: não aparece no site
    foto: "img/carros/honda-civic-touring.jpg",
    selos: ["Laudo Aprovado", "Único Dono"],
    opcionais: ["Teto solar", "Bancos em couro"]
  }
];

// Procura um carro pelo id. Se não achar, lança um erro (throw).
function buscarCarro(id) {
  for (let i = 0; i < carros.length; i++) {
    if (carros[i].id === id) {
      return carros[i];
    }
  }
  throw new Error("Veículo não encontrado.");
}
