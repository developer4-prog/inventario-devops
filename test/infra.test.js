const request = require('supertest');
const { createApp } = require('../src/app');

test('infraestructura: salud disponible antes del taller de desarrollo', async () => {
  await request(createApp()).get('/health').expect(200, {
    estado: 'ok', revision: 'local'
  });
});

test('productos: devuelve listado inicial con estado 200', async () => {
  const res = await request(createApp()).get('/productos').expect(200);
  expect(Array.isArray(res.body)).toBe(true);
});
