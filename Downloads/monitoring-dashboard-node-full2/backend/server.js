const express = require('express');
const app = express();
const start = Date.now();

app.get('/metrics', (req, res) => {
  const uptime = Math.floor((Date.now() - start) / 1000);
  res.json({
    cpu_percent: parseFloat((10 + Math.random() * 70).toFixed(1)),
    latency_ms: Math.floor(50 + Math.random() * 250),
    req_per_min: Math.floor(100 + Math.random() * 2000),
    uptime_seconds: uptime,
    ts: new Date().toISOString()
  });
});

app.get('/healthz', (req, res) => res.send('ok'));
app.get('/readyz', (req, res) => res.send('ready'));

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Backend running on port ${port}`));
