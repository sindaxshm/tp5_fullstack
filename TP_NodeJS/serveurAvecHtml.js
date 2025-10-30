const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  fs.readFile('message.txt', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`
        <html>
          <body>
            <h1>404 - Fichier non trouvé</h1>
          </body>
        </html>
      `);
      return;
    }
    
    const htmlPage = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Mon Serveur Node.js</title>
          <meta charset="utf-8">
        </head>
        <body>
          <h1>Bienvenue sur mon serveur</h1>
          <p>${data}</p>
          <footer>
            <hr>
            <small>Serveur créé avec Node.js - ${new Date().toLocaleDateString()}</small>
          </footer>
        </body>
      </html>
    `;
    
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(htmlPage);
  });
});

server.listen(8080, () => {
  console.log('✅ Serveur HTML démarré sur http://localhost:8080');
});