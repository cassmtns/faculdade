# McQueen Motors | Projeto Final N2 (Prática de Programação)

Vitrine digital de uma loja de carros seminovos. HTML + CSS + JavaScript puro, sem bibliotecas externas e sem servidor.

## Versão 4.0

Sem texto de "projeto acadêmico" no cadastro; ano do usado digitado (sem setinhas); nada de envio por WhatsApp; sem estrelas nos favoritos; status dos carros não aparece em lugar nenhum (vendidos saem da vitrine na hora, e o filtro "Somente disponíveis" saiu); cards sem a etiqueta de categoria; sem animações de hover.

## Versão 3.0

Fotos reais dos carros (JPG, 1280 px); "Parcerias" saiu do menu do topo (continua no rodapé); diferenciais sem texto de apoio e sem ícones; nenhum degradê no site; "Avalie seu usado" sem anexo de fotos.

## Versão 2.0

Sem barra superior e sem linha de copyright; loja em Goiânia - GO; contato sem botões de WhatsApp e ligar; Sobre sem "Nossa estrutura" e "Política de Privacidade"; banner com a nova imagem; cards sem status e sem faixa de vendido.

## Como rodar

1. Descompacte a pasta `mcqueen-motors`.
2. Dê dois cliques em `index.html`. Pronto, abre no navegador.

Não precisa instalar nada nem colar código em lugar nenhum. Recomendado: abrir a pasta no VS Code e usar a extensão **Live Server** (botão "Go Live") para a página recarregar sozinha quando vocês editarem.

Para ver os dados salvos: F12 > aba **Application** > **Local Storage** / **Session Storage**.
Para "zerar" o site antes da apresentação: na mesma tela, botão direito > Clear.

## Estrutura de pastas

```
mcqueen-motors/
├── index.html           Home
├── estoque.html         Catálogo com filtros e ordenação
├── veiculo.html         Detalhes de um veículo (veiculo.html?id=1)
├── financiamento.html   Simulador
├── avalie.html          Avaliação do usado para troca
├── sobre.html           A loja, missão, parcerias
├── contato.html         Mapa e formulário de contato
├── login.html           Entrar / Cadastrar / Minha conta
├── css/estilo.css       Todo o CSS (mobile-first)
├── js/
│   ├── biblioteca.js    Biblioteca própria (formatação, storage, validações)
│   ├── dados.js         Array de veículos + funções de busca
│   ├── geral.js         Menu, login no cabeçalho, card de veículo, avisos
│   └── home.js, estoque.js, veiculo.js, financiamento.js,
│       avalie.js, contato.js, login.js   (um por página)
└── img/                 carro-destaque.png (banner) e carros/ (uma foto por veículo)
```

Ordem dos scripts em toda página: `biblioteca.js` → `dados.js` → `geral.js` → script da página. Se inverter, quebra.

## Mapa do site (fluxo)

```
index ──┬── estoque ── veiculo ──┬── (sem login) ── login ── volta para veiculo#interesse
        │                        ├── financiamento ── "Solicitar aprovação" ── veiculo#interesse
        │                        └── favoritos ── login (Minha conta)
        ├── financiamento
        ├── avalie ── (sem login) ── login ── volta para avalie com os dados preenchidos
        ├── sobre (#parcerias)
        └── contato
```

## Onde está cada conteúdo das aulas

| Aula | Onde mostrar |
|---|---|
| Variáveis, operadores | Todo o JS. Bom exemplo: `financiamento.js` (constantes `TAXA_JUROS_MENSAL`, `let prazoSelecionado`) |
| Arrays, if/else, switch, ternário | Array em `dados.js`; switch em `ordenarVeiculos` (estoque.js); ternário no contador de resultados (estoque.js) |
| Repetição (for, while, forEach) | `for` em `buscarVeiculoPorId` (dados.js) e botões de prazo (financiamento.js); `while` em `mostrarRecemChegados` (home.js); `forEach` em vários; `for...of` em `aplicarFiltros` |
| Funções e biblioteca própria | `js/biblioteca.js` inteiro. Função que devolve função: `criarValidadorObrigatorio` (avalie.js) |
| Erros: try/catch/finally, throw | Validações em biblioteca.js lançam `throw`; `try/catch/finally` no carregamento do veículo e no envio do interesse (veiculo.js); `lerStorage` protege o `JSON.parse` |
| Planejamento, pastas, nomes | Estrutura acima; arquivos em minúsculas sem acento |
| HTML semântico | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `dl`, `blockquote` |
| CSS | Variáveis, box model (`box-sizing`), Flexbox (cabeçalho, cards), Grid (grades, estoque), `position` sticky/absolute/fixed |
| Responsividade | Mobile-first + 2 media queries no fim do CSS; unidades `rem`; menu ☰ |
| DOM | `createElement`/`appendChild` nos cards; `remove()` no aviso e nos favoritos; `innerHTML`, `classList` |
| Eventos e formulários | `submit` + `preventDefault`, `input` (máscara de telefone e filtros ao vivo), `blur` (contato), `change` |
| Persistência | `localStorage`: usuarios, leads, avaliacoes, favoritos, mensagensContato. `sessionStorage`: usuarioLogado, simulacaoPendente, rascunhoAvaliacao. Sempre com `JSON.stringify`/`JSON.parse` |

## Regras de negócio implementadas

RN01/04 status guardado nos dados e usado só na lógica (não aparece na tela); vendidos saem da vitrine na hora · RN03 reservado não aceita proposta · RN06 login só para ações · RN07 cadastro rápido · RN08 volta ao ponto exato · RN09 validação com máscara · RN10 lead duplicado em 24 h · RN12/13/14 simulador · RN15/16 avaliação de usado.

**Não implementado (precisa de servidor):** painel administrativo e perfis (RN17), envio real ao CRM e fila de vendedores (RN11), alerta de 48 h (RN03), vídeo do veículo. Vale dizer isso na apresentação como "próximos passos".

## Roteiro de teste para a demo

1. Home → busca rápida "SUV" → estoque já filtrado.
2. Abrir a BMW → clicar em "Simular financiamento" → mudar para 60x → "Solicitar aprovação".
3. Vai pedir login → cadastrar → volta sozinho para o formulário com a simulação anexada.
4. Enviar interesse. Enviar de novo: aparece o aviso de duplicidade.
5. Salvar nos favoritos → "Olá, Nome" → Minha conta mostra tudo.
6. Abrir a Mercedes C300 (reservada): botões de interesse bloqueados. Abrir `veiculo.html?id=99`: mensagem de erro do try/catch.
7. Diminuir a janela para mostrar o menu mobile.
