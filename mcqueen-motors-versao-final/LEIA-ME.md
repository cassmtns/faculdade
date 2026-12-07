# McQueen Motors | Projeto Final N2 (Prática de Programação)

Vitrine digital de uma loja de carros. HTML + CSS + JavaScript puro.

## Como rodar

Descompacte e dê dois cliques em `index.html`. Não precisa instalar nada.
Para ver os dados salvos: F12 > Application > Local Storage / Session Storage.

## Pastas e arquivos

```
mcqueen-motors/
├── index.html          Home
├── estoque.html        Catálogo com filtros
├── veiculo.html        Detalhes de um carro (veiculo.html?id=1)
├── financiamento.html  Simulador
├── avalie.html         Avaliação do usado
├── sobre.html          A loja e parcerias
├── contato.html        Mapa e formulário
├── login.html          Entrar, cadastrar e minha conta
├── css/estilo.css
├── js/
│   ├── biblioteca.js   Biblioteca própria (preço, localStorage, validações)
│   ├── dados.js        Array de carros + buscarCarro()
│   ├── geral.js        Menu, usuário no cabeçalho, criarCard()
│   └── home.js, estoque.js, veiculo.js, financiamento.js, avalie.js, contato.js, login.js
└── img/
```

Ordem dos scripts em toda página: `biblioteca.js`, `dados.js`, `geral.js`, script da página.

## Mapa do site

```
index ─┬─ estoque ── veiculo ──┬─ (sem login) ── login ── volta para o carro
       │                       └─ financiamento ── "Solicitar aprovação" ── veiculo
       ├─ financiamento
       ├─ avalie
       ├─ sobre
       └─ contato
```

## Onde está cada conteúdo das aulas

| Aula | Onde |
|---|---|
| Variáveis e operadores | `const`/`let` em todos os arquivos; operadores em `financiamento.js` (`entrada < valor * ENTRADA_MINIMA`) |
| Arrays e condicionais | array `carros` (dados.js); `if` nos filtros (estoque.js); `switch` em `ordenar()` (estoque.js); ternário no contador (estoque.js) e na avaliação (avalie.js) |
| Repetição | `for` em `buscarCarro()` (dados.js) e no cadastro (login.js); `while` na Home (home.js); `forEach` para mostrar listas |
| Funções e biblioteca | `biblioteca.js`; `criarCard()`, `calcularParcela()`, `mostrarCarros()` |
| Erros | `throw` nas validações (biblioteca.js) e em `buscarCarro()`; `try/catch/finally` ao abrir um carro (veiculo.js); `try/catch` em todos os formulários |
| HTML semântico | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer` |
| CSS | variáveis de cor, box model, Flexbox (cabeçalho), Grid (grades de cards), `position: sticky` |
| Responsividade | mobile-first, `rem`, 2 media queries, menu ☰ no celular |
| DOM | `getElementById`, `createElement`, `appendChild`, `innerHTML`, `remove()` (remover favorito) |
| Eventos e formulários | `submit` + `preventDefault`, `click`, `change`, `input`; mensagem de erro embaixo de cada formulário |
| Persistência | `localStorage`: usuarios, interesses, avaliacoes, mensagens, favoritos. `sessionStorage`: usuarioLogado, voltarPara, simulacao. Sempre com `JSON.stringify`/`JSON.parse` |

## Roteiro da demonstração

1. Home: mostrar os Recém-chegados e clicar em "Ver estoque".
2. Estoque: filtrar por SUV, buscar "corolla", ordenar por preço.
3. Abrir a BMW > Simular financiamento > entrada menor que 20% mostra erro > corrigir > Calcular > Solicitar aprovação.
4. Sem login, pede para entrar > cadastrar > volta para o carro com a simulação na mensagem > enviar.
5. Salvar nos favoritos > Olá, Nome > Minha conta > remover favorito.
6. Abrir a Mercedes (reservada): "Tenho interesse" bloqueado. Abrir `veiculo.html?id=99`: erro do try/catch.
7. Diminuir a janela: menu ☰.
