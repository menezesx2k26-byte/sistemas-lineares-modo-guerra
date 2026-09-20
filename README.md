# 🧮 Sistemas Lineares — Tutor Gamificado + Laboratório Rust

Ambiente de estudo para Sistemas Lineares com duas frentes complementares:

1. uma aplicação web gamificada, estática e mobile-first;
2. um experimento em Rust para detecção de matrizes singulares de até **1000 × 1000**.

O projeto nasceu como um “modo guerra” de estudo e evoluiu para um repositório híbrido de aprendizagem, validação matemática e experimentação computacional.

## 🎯 O que a aplicação web treina

- equações lineares;
- matriz aumentada;
- operações elementares por linhas;
- escalonamento;
- sistemas SPD, SPI e SI;
- sistemas homogêneos;
- parâmetros;
- determinantes e casos especiais;
- interpretação de soluções;
- revisão adaptativa por habilidade.

A experiência inclui:

- **Jornada** linear;
- **Laboratório**;
- **Duelos**;
- **Boss**;
- **Treino infinito**;
- **Grimório**;
- feedback matemático após erros;
- persistência de progresso no `localStorage`.

## 🗺️ Jornada didática

A campanha principal usa uma trilha canônica com dezenas de missões e microaulas de formalização.

O botão **Continuar jornada** procura a próxima missão ainda não concluída. Modos auxiliares existem para prática adicional, mas não alteram arbitrariamente a ordem da campanha.

Questões provenientes das listas são identificadas como tais; questões sintéticas são marcadas como **Gerada**.

## 🌐 Aplicação web

Stack:

- HTML;
- CSS;
- JavaScript;
- MathJax via CDN.

Não há backend para a aplicação de estudo.

### Executar

Abra `index.html` diretamente ou use um servidor estático:

```bash
python -m http.server
```

Depois abra o endereço informado pelo terminal.

## 🦀 Experimento Rust — matrizes singulares

O diretório:

```text
rust-singular-matrices/
```

contém um crate Rust independente para determinar se uma matriz quadrada real de ordem `n <= 1000` é singular.

Em vez de calcular a inversa inteira, o programa estima o posto por eliminação de Gauss com pivoteamento parcial:

```text
A invertível  ⇔ rank(A) = n
A singular   ⇔ rank(A) < n
```

### Executar

```bash
cd rust-singular-matrices
cargo run --release
```

### Testar

```bash
cargo test
```

A implementação usa `f64`, armazenamento contíguo e tolerância numérica. Para criptografia modular ou álgebra exata, o critério precisa ser adaptado ao corpo/anel correspondente.

## 🧪 Integração contínua

O repositório possui workflow dedicado ao módulo Rust:

```text
.github/workflows/rust-singular-matrices.yml
```

Ele testa e compila o crate para evitar regressões silenciosas.

## 📁 Estrutura

```text
/
├── .github/                 CI
├── assets/                  recursos visuais
├── rust-singular-matrices/  experimento Rust 1000×1000
├── index.html               aplicação de estudo
├── style.css                interface
├── script.js                motor pedagógico
└── README.md
```

## 🎨 Decisões de UX

- mobile-first;
- uma decisão principal por tela;
- botões grandes;
- fórmulas largas com rolagem horizontal;
- tema claro/escuro persistente;
- navegação sem depender de hover;
- feedback imediato;
- conteúdo longo concentrado no Grimório;
- progresso preservado localmente.

## ✅ Qualidade matemática

O projeto mantém verificações específicas para:

- contagem e origem das questões;
- alternativas e feedbacks;
- consistência de classificações;
- pivôs, contradições e variáveis livres;
- renderização matemática;
- ausência de lacunas no banco principal.

O Sistema III da Lista 10 permanece explicitamente sinalizado para conferência quando a extração do enunciado não oferece evidência suficiente.

## 🚀 Deploy

A aplicação web pode ser publicada em qualquer hospedagem estática, incluindo Cloudflare Pages.

Configuração típica:

```text
Production branch: main
Framework preset: None
Build command: exit 0
Build output directory: .
```

O nome atual deste repositório é **`edu-sistemas-lineares`**. Instruções antigas que apontem para `sistemas-lineares-modo-guerra` são legado.

## 📚 Referências pedagógicas

O desenho didático foi influenciado por:

- OpenStax — sistemas lineares e eliminação gaussiana;
- Khan Academy — redução por linhas;
- The Learning Scientists — recuperação ativa e interleaving;
- Nielsen Norman Group — progressive disclosure e redução de carga cognitiva.

---

**Status:** aplicação web estável + laboratório Rust ativo. 🚀