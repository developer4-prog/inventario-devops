const request = require('supertest');
const { createApp } = require('../src/app');

describe('Integracion HTTP real - /productos (RF-01 / RF-02)', () => {
  test('crea Cable HDMI con stock 10, lista, rechaza stock -1 y no altera el estado', async () => {
    const app = createApp();

    const altaValida = await request(app)
      .post('/productos')
      .send({ nombre: ' Cable HDMI ', stock: 10 });

    expect(altaValida.status).toBe(201);
    expect(altaValida.body).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        nombre: 'Cable HDMI',
        stock: 10,
      })
    );
    expect(altaValida.body.id).toBeGreaterThan(0);

    const listadoInicial = await request(app).get('/productos');
    expect(listadoInicial.status).toBe(200);
    expect(Array.isArray(listadoInicial.body)).toBe(true);
    expect(listadoInicial.body).toHaveLength(1);
    expect(listadoInicial.body[0]).toEqual(altaValida.body);

    const altaInvalida = await request(app)
      .post('/productos')
      .send({ nombre: 'Cable HDMI', stock: -1 });

    expect(altaInvalida.status).toBe(400);
    expect(altaInvalida.body).toMatchObject({
      codigo: 'VALIDACION',
    });

    const listadoTrasRechazo = await request(app).get('/productos');
    expect(listadoTrasRechazo.status).toBe(200);
    expect(Array.isArray(listadoTrasRechazo.body)).toBe(true);
    expect(listadoTrasRechazo.body).toHaveLength(1);
    expect(listadoTrasRechazo.body).toEqual([altaValida.body]);
  });

  test('otra llamada a createApp() inicia con listado vacio y aislada', async () => {
    const appA = createApp();
    await request(appA)
      .post('/productos')
      .send({ nombre: ' Cable HDMI ', stock: 10 })
      .expect(201);

    const appB = createApp();
    const resB = await request(appB).get('/productos');
    expect(resB.status).toBe(200);
    expect(resB.body).toEqual([]);
  });
});
