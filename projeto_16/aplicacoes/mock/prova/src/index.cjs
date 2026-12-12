const express = require('express');
const { health } = require('./health.cjs');
if (process.env.NODE_ENV === 'production') throw new Error('Prova Mock proibida em produção');
const app = express();
app.disable('x-powered-by');
app.get('/health', (_req, res) => res.json(health()));
app.listen(3003, '127.0.0.1');
