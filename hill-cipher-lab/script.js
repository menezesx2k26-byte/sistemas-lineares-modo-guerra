const MODULUS = 26;

const mod = (value, modulus = MODULUS) => ((value % modulus) + modulus) % modulus;

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

function modularInverse(value, modulus = MODULUS) {
  const normalized = mod(value, modulus);
  for (let candidate = 1; candidate < modulus; candidate += 1) {
    if (mod(normalized * candidate, modulus) === 1) return candidate;
  }
  return null;
}

function determinant([[a, b], [c, d]]) {
  return a * d - b * c;
}

function inverseMatrix(matrix) {
  const [[a, b], [c, d]] = matrix;
  const inverseDeterminant = modularInverse(determinant(matrix));
  if (inverseDeterminant === null) return null;
  return [
    [mod(inverseDeterminant * d), mod(-inverseDeterminant * b)],
    [mod(-inverseDeterminant * c), mod(inverseDeterminant * a)]
  ];
}

function normalizeMessage(message) {
  const normalized = message.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, '');
  return normalized.length % 2 === 0 ? normalized : `${normalized}X`;
}

function transform(message, matrix) {
  const normalized = normalizeMessage(message);
  const blocks = [];
  let output = '';

  for (let index = 0; index < normalized.length; index += 2) {
    const source = [normalized.charCodeAt(index) - 65, normalized.charCodeAt(index + 1) - 65];
    const target = [
      mod(matrix[0][0] * source[0] + matrix[0][1] * source[1]),
      mod(matrix[1][0] * source[0] + matrix[1][1] * source[1])
    ];
    const letters = target.map((value) => String.fromCharCode(value + 65)).join('');
    output += letters;
    blocks.push({ letters: normalized.slice(index, index + 2), source, target, result: letters });
  }
  return { normalized, output, blocks };
}

if (typeof module !== 'undefined') {
  module.exports = { mod, gcd, modularInverse, determinant, inverseMatrix, normalizeMessage, transform };
}

if (typeof document !== 'undefined') {
  const ids = ['k00', 'k01', 'k10', 'k11'];
  const keyInputs = ids.map((id) => document.getElementById(id));
  const message = document.getElementById('message');
  const output = document.getElementById('output');
  const keyStatus = document.getElementById('key-status');
  const normalization = document.getElementById('normalization');
  const steps = document.getElementById('steps');
  const decryptButton = document.getElementById('decrypt');

  const readMatrix = () => [
    [Number(keyInputs[0].value), Number(keyInputs[1].value)],
    [Number(keyInputs[2].value), Number(keyInputs[3].value)]
  ].map((row) => row.map((value) => mod(Number.isFinite(value) ? value : 0)));

  function updateKeyStatus() {
    const matrix = readMatrix();
    const det = determinant(matrix);
    const valid = gcd(det, MODULUS) === 1;
    keyStatus.textContent = valid
      ? `det(K) = ${det} ≡ ${mod(det)} (mod 26) · chave invertível`
      : `det(K) = ${det} ≡ ${mod(det)} (mod 26) · chave não invertível`;
    keyStatus.classList.toggle('invalid', !valid);
    decryptButton.disabled = !valid;
    return valid;
  }

  function render(result, operationMatrix) {
    output.textContent = result.output || '—';
    normalization.textContent = result.normalized
      ? `Entrada normalizada: ${result.normalized}`
      : 'Digite ao menos uma letra.';
    steps.innerHTML = result.blocks.length
      ? result.blocks.map((block) => `
          <div class="step">
            <span>${block.letters}</span>
            <span>[${operationMatrix[0].join(' ')}; ${operationMatrix[1].join(' ')}] · [${block.source.join(' ')}]ᵀ ≡ [${block.target.join(' ')}]ᵀ</span>
            <strong>${block.result}</strong>
          </div>`).join('')
      : '<p class="muted">Nenhum bloco para processar.</p>';
  }

  document.getElementById('encrypt').addEventListener('click', () => {
    if (!updateKeyStatus()) return;
    const matrix = readMatrix();
    render(transform(message.value, matrix), matrix);
  });

  decryptButton.addEventListener('click', () => {
    const inverse = inverseMatrix(readMatrix());
    if (!inverse) return;
    render(transform(message.value, inverse), inverse);
  });

  document.getElementById('copy').addEventListener('click', async (event) => {
    if (output.textContent === '—') return;
    await navigator.clipboard.writeText(output.textContent);
    event.currentTarget.textContent = 'Copiado!';
    setTimeout(() => { event.currentTarget.textContent = 'Copiar'; }, 1200);
  });

  keyInputs.forEach((input) => input.addEventListener('input', updateKeyStatus));
  updateKeyStatus();
}
