const { stockValido } = require('../src/producto');

describe('RF-01 - stockValido (clases validas, fronteras y casos adicionales)', () => {
  test.each([
    [0, true],
    [1, true],
    [2147483647, true],
    [-1, false],
    [1.5, false],
    [2147483648, false],
    ['10', false],
    [null, false],
    [NaN, false],
  ])('stockValido(%p) debe retornar %p', (entrada, esperado) => {
    const obtenido = stockValido(entrada);
    expect(obtenido).toBe(esperado);
  });
});
