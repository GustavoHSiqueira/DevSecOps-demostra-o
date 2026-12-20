const express = require('express');
const app = express();

// Desabilita o header X-Powered-By (boa prática de segurança)
app.disable('x-powered-by');

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'pi-devsecops-demo' });
});

app.get('/', (req, res) => {
  res.status(200).send('API DevSecOps funcionando!');
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
}

module.exports = app;