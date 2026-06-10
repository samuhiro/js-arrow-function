console.log("caricato");

const prices = [100, 200, 320, 1500];

// map - restituisce una copia dell'array iniziale, ma ogni elemento è modificato
// sintassi: array.map(elemento => elementoModificato)
const newPrices = prices.map(price => price + (price * 22 / 100));
console.log("--- map ---");
console.log("Prezzi originali:", prices);        // [100, 200, 320, 1500]
console.log("Prezzi + IVA 22%:", newPrices);     // [122, 244, 390.4, 1830]
console.log("L'array originale è invariato:", prices); // [100, 200, 320, 1500]

// forEach - esegue una operazione per ogni elemento dell'array, non restituisce niente
// sintassi: array.forEach(elemento => operazione)
console.log("\n--- forEach ---");
prices.forEach(price => console.log(price + "€"));
// Stampa: 100€, 200€, 320€, 1500€
// forEach scorre tutti gli elementi ma non crea un nuovo array

// find - cerca il primo elemento che soddisfa la condizione e lo restituisce
// sintassi: array.find(elemento => condizione)
console.log("\n--- find ---");
const trovato = prices.find(price => price >= 1499);
console.log("Primo prezzo >= 1499:", trovato);   // 1500
const nonTrovato = prices.find(price => price > 5000);
console.log("Nessun prezzo > 5000:", nonTrovato); // undefined

// filter - restituisce un NUOVO array con solo gli elementi che soddisfano la condizione
// sintassi: array.filter(elemento => condizione)
console.log("\n--- filter ---");
const trovati = prices.filter(price => price >= 310);
console.log("Prezzi originali:", prices);         // [100, 200, 320, 1500]
console.log("Prezzi >= 310:", trovati);           // [320, 1500]
console.log("L'array originale è invariato:", prices); // [100, 200, 320, 1500]

// some - return true se c'è almeno uno che soddisfa la condizione
console.log("\n--- some ---");
const biggerThan1499 = prices.some(price => price > 1499);
console.log("C'è un prezzo > 1499?", biggerThan1499); // true
const allNegative = prices.some(price => price < 0);
console.log("C'è un prezzo negativo?", allNegative);   // false

// every - return true se TUTTI gli elementi soddisfano la condizione
console.log("\n--- every ---");
const everyBiggerThan1499 = prices.every(price => price > 1499);
console.log("Tutti i prezzi sono > 1499?", everyBiggerThan1499); // false
const allPositive = prices.every(price => price > 0);
console.log("Tutti i prezzi sono positivi?", allPositive);       // true

// reduce - riduce l'array a un singolo valore accumulato
// sintassi: array.reduce((accumulatore, elemento) => ..., valoreIniziale)

// 1. Somma totale dei prezzi
console.log("\n--- reduce ---");
const totale = prices.reduce((acc, price) => acc + price, 0);
console.log("Totale:", totale); // 2120

// 2. Prezzo massimo
const maxPrice = prices.reduce((acc, price) => price > acc ? price : acc, 0);
console.log("Max:", maxPrice); // 1500

// 3. Contare quanti prezzi superano 200
const countOver200 = prices.reduce((acc, price) => price > 200 ? acc + 1 : acc, 0);
console.log("Prezzi > 200:", countOver200); // 2

