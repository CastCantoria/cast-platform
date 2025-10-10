import express from 'express';

const app = express();
const PORT = process.env.PORT || 5000;

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Serveur minimal en ligne' });
});

app.listen(PORT, () => {
  console.log(`✅ Serveur minimal démarré sur http://localhost:${PORT}`);
});