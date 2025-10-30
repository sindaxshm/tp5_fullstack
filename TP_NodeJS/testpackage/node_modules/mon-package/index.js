/**
 * Mon premier package personnalisé
 */

function hello(nom = 'Monde') {
  return `👋 Bonjour ${nom} !`;
}

function auRevoir(nom = 'Monde') {
  return `👋 Au revoir ${nom} !`;
}

function getVersion() {
  return '1.0.0';
}

module.exports = {
  hello,
  auRevoir,
  getVersion
};