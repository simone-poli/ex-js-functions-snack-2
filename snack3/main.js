const somma = (a, b) => a + b;
const moltiplica = (a, b) => a * b;

const eseguiOperazione = (a, b, operazione) => operazione(a, b);

console.log(eseguiOperazione(8, 15, somma)); 
console.log(eseguiOperazione(21, 4, moltiplica)); 