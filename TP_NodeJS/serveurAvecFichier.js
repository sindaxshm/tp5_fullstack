const http = require('http');
const fs = require('fs');

const PORT = 8080;

const server = http.createServer((req, res) => {
  console.log(`📨 Requête reçue: ${req.method} ${req.url}`);
  
  fs.readFile('message.txt', 'utf8', (err, data) => {
    if (err) {
      console.error('❌ Erreur de lecture:', err);
      res.writeHead(404, { 
        'Content-Type': 'text/plain; charset=utf-8' 
      });
      res.end('❌ Fichier non trouvé - Erreur 404');
      return;
    }
    
    console.log('✅ Fichier lu avec succès');
    res.writeHead(200, { 
      'Content-Type': 'text/plain; charset=utf-8' 
    });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`✅ Serveur avec lecture fichier démarré sur http://localhost:${PORT}`);
  console.log(`📁 Le serveur va lire le fichier: message.txt`);
  console.log(`🛑 Pour arrêter: Ctrl+C`);
});

// Gestion gracieuse de l'arrêt
process.on('SIGINT', () => {
  console.log('\n🛑 Arrêt du serveur...');
  process.exit(0);
});