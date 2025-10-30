// Dans un autre dossier
const monPackage = require('mon-package');

console.log(monPackage.hello('Node.js'));
console.log(monPackage.auRevoir('JavaScript'));
console.log(`Version: ${monPackage.getVersion()}`);