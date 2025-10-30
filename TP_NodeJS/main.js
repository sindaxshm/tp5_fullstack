const calcul = require('./calcul');

console.log(`10 + 5 = ${calcul.addition(10, 5)}`);
console.log(`10 - 5 = ${calcul.soustraction(10, 5)}`);

// Tests supplémentaires
console.log(`\n🔢 Tests supplémentaires:`);
console.log(`7 + 3 = ${calcul.addition(7, 3)}`);
console.log(`15 - 8 = ${calcul.soustraction(15, 8)}`);