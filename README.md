# Guia Interativo: Como Jogar Craps

Guia didático e simulador interativo em português para aprender **Craps** — do funcionamento básico da rodada às probabilidades e apostas com menor vantagem da casa.

## Funcionalidades

- **Simulador de rodada (Pass Line):**
  - Dados 3D animados com geração aleatória via `crypto.getRandomValues`.
  - Indicador de fase (*Come-out roll* / *Point*), disco `OFF`/`ON` e marcação dos números de *point* (`4, 5, 6, 8, 9, 10`).
  - Placar de vitórias e derrotas na *Pass Line* e histórico dos últimos lançamentos.
- **Conteúdo completo do guia:**
  - **O que é Craps:** visão geral do jogo e funções na mesa (*Shooter*, *Stickman*, *Dealers* e *Boxman*).
  - **Fluxo da rodada:** explicação das fases *Come-out roll* e *Point* acompanhada de fluxograma em SVG.
  - **Apostas básicas e outras apostas:** tabelas comparativas com regras, pagamentos e vantagem da casa.
  - **Probabilidades das somas:** gráfico interativo das 36 combinações possíveis de dois dados de 6 faces.
  - **Etiqueta, estratégia e glossário:** boas práticas na mesa, estratégia simples para iniciantes, glossário de termos e seção de jogo responsável.

## Estrutura do Projeto

```text
craps/
├── index.html   # Estrutura semântica do guia e do simulador
├── style.css    # Estilização, tema visual e animação dos dados 3D
├── script.js    # Lógica do simulador, gráfico de probabilidades e interações
└── README.md    # Documentação do projeto
```

## Como Executar

O projeto é estático (HTML, CSS e JavaScript puro), sem dependências nem etapa de build:

1. Clone o repositório:
   ```bash
   git clone https://github.com/GioBrendo/craps.git
   ```
2. Abra o arquivo `index.html` diretamente no navegador (ou utilize uma extensão como *Live Server*).

## Aviso

Este é um guia de estudo. O simulador utiliza números aleatórios e não envolve dinheiro real.
