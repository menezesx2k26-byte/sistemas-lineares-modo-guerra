# Hill Cipher Lab

Mini laboratório interativo para visualizar a cifra de Hill com matrizes 2×2 e aritmética modular em `Z_26`.

## Recursos

- criptografia e descriptografia diretamente no navegador;
- validação automática da inversibilidade da matriz-chave;
- exibição do determinante, do inverso modular e dos blocos processados;
- exemplo pronto com a matriz clássica `[[3, 3], [2, 5]]`;
- zero dependências e funcionamento offline.

## Como executar

Abra `index.html` em qualquer navegador moderno.

## Modelo matemático

Cada par de letras é convertido em um vetor-coluna com `A = 0, ..., Z = 25`. Para uma matriz-chave `K`, a cifra calcula:

`C = K · P (mod 26)`

A descriptografia existe somente quando `gcd(det(K), 26) = 1`, caso em que:

`P = K^-1 · C (mod 26)`

> Projeto educacional. A cifra de Hill não oferece segurança para uso real.
