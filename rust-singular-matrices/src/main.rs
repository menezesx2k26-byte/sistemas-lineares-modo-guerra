const MAX_N: usize = 1000;

#[derive(Clone, Debug)]
struct Matrix {
    n: usize,
    data: Vec<f64>,
}

impl Matrix {
    fn new(n: usize, data: Vec<f64>) -> Result<Self, String> {
        if n == 0 {
            return Err("A matriz nao pode ser vazia.".into());
        }
        if n > MAX_N {
            return Err(format!("A matriz excede o limite de {MAX_N}x{MAX_N}."));
        }
        if data.len() != n * n {
            return Err(format!(
                "Quantidade invalida de elementos: esperado {}, recebido {}.",
                n * n,
                data.len()
            ));
        }
        if data.iter().any(|x| !x.is_finite()) {
            return Err("A matriz contem NaN ou infinito.".into());
        }

        Ok(Self { n, data })
    }

    #[inline]
    fn idx(&self, row: usize, col: usize) -> usize {
        row * self.n + col
    }

    #[inline]
    fn get(&self, row: usize, col: usize) -> f64 {
        self.data[self.idx(row, col)]
    }

    #[inline]
    fn set(&mut self, row: usize, col: usize, value: f64) {
        let index = self.idx(row, col);
        self.data[index] = value;
    }

    fn swap_rows(&mut self, a: usize, b: usize) {
        if a == b {
            return;
        }
        for col in 0..self.n {
            let ia = self.idx(a, col);
            let ib = self.idx(b, col);
            self.data.swap(ia, ib);
        }
    }

    fn scale(&self) -> f64 {
        self.data
            .iter()
            .fold(0.0_f64, |acc, &x| acc.max(x.abs()))
            .max(1.0)
    }

    /// Calcula o posto usando eliminacao de Gauss com pivoteamento parcial.
    ///
    /// Complexidade de tempo: O(n^3)
    /// Memoria adicional: O(n^2), pois trabalhamos sobre uma copia.
    fn rank(&self) -> usize {
        let mut a = self.clone();
        let n = a.n;

        // Tolerancia relativa ao tamanho e escala da matriz.
        let tol = f64::EPSILON * (n as f64) * a.scale() * 32.0;

        let mut pivot_row = 0usize;

        for pivot_col in 0..n {
            if pivot_row == n {
                break;
            }

            let mut best_row = pivot_row;
            let mut best_abs = a.get(best_row, pivot_col).abs();

            for row in (pivot_row + 1)..n {
                let candidate = a.get(row, pivot_col).abs();
                if candidate > best_abs {
                    best_abs = candidate;
                    best_row = row;
                }
            }

            if best_abs <= tol {
                continue;
            }

            a.swap_rows(pivot_row, best_row);
            let pivot = a.get(pivot_row, pivot_col);

            for row in (pivot_row + 1)..n {
                let value = a.get(row, pivot_col);
                if value.abs() <= tol {
                    a.set(row, pivot_col, 0.0);
                    continue;
                }

                let factor = value / pivot;
                a.set(row, pivot_col, 0.0);

                for col in (pivot_col + 1)..n {
                    let updated = a.get(row, col) - factor * a.get(pivot_row, col);
                    a.set(row, col, updated);
                }
            }

            pivot_row += 1;
        }

        pivot_row
    }

    fn is_singular(&self) -> bool {
        self.rank() < self.n
    }
}

fn main() -> Result<(), String> {
    // Exemplo singular: L3 = L1 + L2.
    let singular = Matrix::new(
        3,
        vec![
            1.0, 2.0, 3.0,
            4.0, 5.0, 6.0,
            5.0, 7.0, 9.0,
        ],
    )?;

    println!("Matriz 1: {}", if singular.is_singular() { "NAO possui inversa" } else { "possui inversa" });
    println!("Posto da matriz 1: {}", singular.rank());

    // Exemplo invertivel.
    let invertible = Matrix::new(
        3,
        vec![
            2.0, 1.0, 0.0,
            1.0, 3.0, 1.0,
            0.0, 1.0, 2.0,
        ],
    )?;

    println!("Matriz 2: {}", if invertible.is_singular() { "NAO possui inversa" } else { "possui inversa" });
    println!("Posto da matriz 2: {}", invertible.rank());

    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn detects_singular_matrix() {
        let m = Matrix::new(
            3,
            vec![
                1.0, 2.0, 3.0,
                4.0, 5.0, 6.0,
                5.0, 7.0, 9.0,
            ],
        )
        .unwrap();

        assert_eq!(m.rank(), 2);
        assert!(m.is_singular());
    }

    #[test]
    fn detects_invertible_matrix() {
        let m = Matrix::new(
            3,
            vec![
                2.0, 1.0, 0.0,
                1.0, 3.0, 1.0,
                0.0, 1.0, 2.0,
            ],
        )
        .unwrap();

        assert_eq!(m.rank(), 3);
        assert!(!m.is_singular());
    }

    #[test]
    fn accepts_1000_by_1000_shape() {
        let n = 1000;
        let mut data = vec![0.0; n * n];
        for i in 0..n {
            data[i * n + i] = 1.0;
        }

        let m = Matrix::new(n, data).unwrap();
        assert_eq!(m.n, 1000);
    }

    #[test]
    fn rejects_matrices_above_limit() {
        let err = Matrix::new(1001, vec![]).unwrap_err();
        assert!(err.contains("1000x1000"));
    }
}
