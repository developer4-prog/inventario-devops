const express = require('express');

function createApp() {
  const app = express();
  app.use(express.json());

  const productos = [];

  app.get('/health', (req, res) => res.json({
    estado: 'ok',
    revision: process.env.BUILD_SHA || 'local'
  }));

  app.get('/productos', (req, res) => {
    res.status(200).json(productos);
  });

  return app;
}

module.exports = { createApp };
