# Matrizes Singulares em Rust

Experimento em Rust para detectar se uma matriz quadrada real de ordem `n <= 1000` nao possui inversa.

A implementacao nao calcula `A^-1`. Em vez disso, calcula o posto por eliminacao de Gauss com pivoteamento parcial. Para uma matriz quadrada `A` de ordem `n`:

```text
A e invertivel     <=> rank(A) = n
A e singular       <=> rank(A) < n
```

## Por que essa abordagem

Calcular a inversa inteira seria trabalho desnecessario quando a pergunta e apenas se ela existe. A eliminacao gaussiana permite detectar a perda de posto em `O(n^3)`.

Para `1000x1000`, a matriz possui 1.000.000 de elementos. Usando `f64`, os valores ocupam cerca de 8 MB. O codigo armazena tudo em um unico `Vec<f64>` para melhorar localidade de memoria em relacao a `Vec<Vec<f64>>`.

## Executar

Requer Rust/Cargo instalado.

```bash
cd rust-singular-matrices
cargo run --release
```

## Testes

```bash
cargo test
```

Os testes cobrem:

- matriz singular;
- matriz invertivel;
- aceitacao estrutural de uma matriz `1000x1000`;
- rejeicao de dimensoes acima do limite.

## Observacao numerica

O programa usa `f64`, portanto singularidade e posto sao avaliados numericamente com uma tolerancia relativa. Para algebra exata ou criptografia modular, o criterio deve ser adaptado ao anel/corpo utilizado.

Por exemplo, em `Z_m`, uma matriz e invertivel modulo `m` quando o determinante e uma unidade modulo `m`; para `Z_26`, isso equivale a:

```text
gcd(det(A), 26) = 1
```

Assim, uma matriz pode ser invertivel sobre os reais e nao ser invertivel modulo 26.
