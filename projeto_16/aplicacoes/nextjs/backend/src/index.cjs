const express = require('express');
const cors = require('cors');
const { normalizeHealth } = require('./integrations/mockHealth.cjs');
if (process.env.NODE_ENV === 'production') throw new Error('Prova proibida em produção');
const app = express();
app.disable('x-powered-by');
app.use(cors({origin:'http://localhost:3000'}));
app.get('/health', async (_req,res) => {
 try {
  const r=await fetch('http://127.0.0.1:3003/health',{signal:AbortSignal.timeout(3000)});
  if (!r.ok) throw new Error('Indisponível');
  res.json(normalizeHealth(await r.json()));
 } catch { res.status(503).json({code:'MOCK_UNAVAILABLE',message:'Prova Mock indisponível'}); }
});
app.listen(3002,'127.0.0.1');
