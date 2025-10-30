const http = require('http');

const PORT = 4000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('✅ Serveur mis à jour sans redémarrage manuel !');
});

server.listen(PORT, () => {
  console.log(`🔄 Serveur avec nodemon sur http://localhost:${PORT}`);
});