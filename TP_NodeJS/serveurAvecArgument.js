const http = require('http');

// Récupération du port depuis les arguments
const PORT = process.argv[2] || 4000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 
    'Content-Type': 'text/html; charset=utf-8' 
  });
  
  const html = `
    <html>
      <head><title>Serveur Node.js</title></head>
      <body>
        <h1>✅ Serveur en fonctionnement</h1>
        <p>Port utilisé: <strong>${PORT}</strong></p>
        <p>Heure du serveur: ${new Date().toLocaleString()}</p>
      </body>
    </html>
  `;
  
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`🌐 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📋 Arguments reçus:`, process.argv);
});