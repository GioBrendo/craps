<div align="center">

# 🎲 Guia Interativo: Como Jogar Craps

**Um guia didático e simulador interativo em português para aprender Craps — da *come-out roll* às probabilidades e apostas com menor vantagem da casa.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Zero Dependencies](https://img.shields.io/badge/Zero_Dependencies-144935?style=for-the-badge)](https://github.com/GioBrendo/craps)

### 🌐 [Acessar o Guia Interativo Online](https://giobrendo.github.io/craps/)

</div>

---

## ✨ Funcionalidades

### 🎯 Simulador de Rodada (*Pass Line*)
- **Dados 3D animados** com geração aleatória via `crypto.getRandomValues`.
- **Painel da mesa em tempo real:** indicador de fase (*Come-out roll* / *Point*), disco `OFF` / `ON` e destaque nos números de *point* (`4`, `5`, `6`, `8`, `9`, `10`).
- **Placar e histórico:** contagem de vitórias e derrotas na *Pass Line* e registro dos últimos 12 lançamentos.

### 📖 Guia Completo
- **O que é Craps:** dinâmica do jogo e funções na mesa (*Shooter*, *Stickman*, *Dealers* e *Boxman*).
- **Fluxo da rodada:** explicação passo a passo da *come-out roll* e da fase do *point*, com fluxograma ilustrado em SVG.
- **Comparativo de apostas:** tabelas organizadas com regras, pagamentos e vantagem da casa — separando apostas básicas (*Pass Line*, *Don't Pass*, *Come*, *Don't Come*, *Odds*) das apostas de maior risco (*Place*, *Buy*, *Field*, *Hardways* e centro da mesa).
- **Probabilidades das somas:** gráfico interativo com as 36 combinações possíveis de dois dados de 6 faces.
- **Etiqueta, estratégia e glossário:** boas práticas na mesa, estratégia simples para iniciantes, glossário de termos e orientações de jogo responsável.

---

## 🗂️ Estrutura do Projeto

```text
craps/
├── index.html   # Estrutura semântica do guia, tabelas, SVG e simulador
├── style.css    # Tema visual de mesa de cassino, layout responsivo e dados 3D
├── script.js    # Lógica do simulador, gráfico de probabilidades e interações
└── README.md    # Documentação do projeto
```

---

## 🚀 Como Executar

Este é um projeto **100% estático** — não precisa instalar dependências nem rodar build.

```bash
# 1. Clone o repositório
git clone https://github.com/GioBrendo/craps.git

# 2. Acesse a pasta
cd craps
```

Depois, abra o arquivo `index.html` diretamente no seu navegador (ou use uma extensão como **Live Server**).

---

## ⚠️ Aviso

> [!NOTE]
> Este projeto é um **guia de estudo**. O simulador utiliza números aleatórios apenas para fins educativos e **não envolve dinheiro real**.

---

<div align="center">
  Feito por <a href="https://github.com/GioBrendo">Giovanni Brendo</a>
</div>
