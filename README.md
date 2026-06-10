# Esercizi JavaScript: Arrow Functions e Metodi degli Array

Esercizi realizzati durante il corso di Web Development di Boolean per praticare l'uso delle arrow functions e dei principali metodi degli array(`map`, `filter`, `find`, `forEach`, `every`, `some`).

Apri `index.html` e inserisci il numero dell'esercizio (1-17) nel prompt per eseguirlo.

## Esercizio 1
Data una lista di prezzi originali, applica uno sconto del 20% a ciascun prodotto.

```js
const prices = [100, 200, 320, 1500];
const newPrices = prices.map(price => price * 0.8);
console.log('Prezzi originali:', prices);
console.log('Prezzi scontati:', newPrices);
```

## Esercizio 2
Data una lista di voti di esami, trova il primo esame non superato.

```js
const voti = [19, 22, 12, 30, 18, 9];
const primoVotoInsufficiente = voti.find(voto => voto < 18);
console.log('Voti originali:', voti);
console.log('Primo voto insufficiente:', primoVotoInsufficiente);
```

## Esercizio 3
Data una lista di consumi elettrici giornalieri in kWh, stampa ogni consumo. Usa `console.warn` per i consumi alti.

```js
const consumi = [3, 5, 2, 12, 3, 4, 8, 2, 10, 5, 7, 9];
consumi.forEach(consumo => consumo > 9 ? console.warn(consumo) : console.log(consumo));
```

## Esercizio 4
Data una lista di nomi, trova solo quelli che hanno una lunghezza tra 3 e 5 caratteri.

```js
const nomi = ["Luca", "Maria", "Giovanni", "Giuseppe", "Sara", "Elena", "Andrea"];
const nomiValidi = nomi.filter(nome => nome.length >= 3 && nome.length <= 5);
console.log("Nomi originali:", nomi);
console.log("Nomi validi:", nomiValidi);
```

## Esercizio 5
Data una lista di parole, verifica che nessuna abbia un carattere maiuscolo.

```js
const parole = ["ciao", "mondo", "BOOLEAN", "js", "Arrow"];
const parolaSenzaMaiuscolo = parole.every(parola => parola === parola.toLowerCase());
console.log("Parole originali:", parole);
console.log("Parole senza maiuscolo:", parolaSenzaMaiuscolo);
```

## Esercizio 6
Data una lista di città, verifica se c'è qualche città composta da più parole (es. 'New York').

```js
const citta = ["Roma", "Vibo Valenzia", "Napoli", "Catania", "Torino", "Barcellona Pozzo Di Gotto"];
const cittaConSpazi = citta.filter(citta => citta.includes(" "));
console.log("Città originali:", citta);
console.log("Città con spazi:", cittaConSpazi);
```

## Esercizio 7
Data una lista di calorie consumate, convertile in kJ.

```js
const calorie = [100, 200, 300, 400, 500];
const kj = calorie.map(caloria => caloria * 4.184);
console.log("Calorie originali:", calorie);
console.log("Calorie in kJ:", kj);
```

## Esercizio 8
Data una lista di ore lavorate ogni giorno della settimana, stampa per ogni giorno il tempo relativo lavorato, in minuti.

```js
const ore = [8, 7.5, 6, 9, 8, 5, 0];
const minuti = ore.map(ora => ora * 60);
minuti.forEach(minuto => console.log(minuto));
console.log("Ore originali:", ore);
```

## Esercizio 9
Data una lista di valutazioni (1-5 stelle), trova solo le recensioni con più di 4 stelle.

```js
const valutazioni = [3, 5, 2, 5, 4, 5, 1, 4];
const migliori = valutazioni.filter(v => v > 4);
console.log("Valutazioni originali:", valutazioni);
console.log("Recensioni con più di 4 stelle:", migliori);
```

## Esercizio 10
Data una lista di stati di prenotazione ("confermata", "annullata", "in attesa"), trova la prima prenotazione annullata.

```js
const prenotazioni = ["confermata", "in attesa", "annullata", "confermata", "annullata"];
const primaAnnullata = prenotazioni.find(stato => stato === "annullata");
console.log("Prenotazioni:", prenotazioni);
console.log("Prima prenotazione annullata:", primaAnnullata);
```

## Esercizio 11
Data una lista di test (true/false), verifica se sono stati tutti superati.

```js
const test = [true, true, false, true, true];
const tuttiSuperati = test.every(t => t === true);
console.log("Test:", test);
console.log("Tutti superati:", tuttiSuperati);
```

## Esercizio 12
Data una lista di temperature medie giornaliere, verifica se c'è almeno un giorno in cui la temperatura è andata sotto 0.

```js
const temperature = [5, -2, 3, 0, 7, -1, 4];
const sottoZero = temperature.some(t => t < 0);
console.log("Temperature:", temperature);
console.log("Almeno un giorno sotto 0:", sottoZero);
```

## Esercizio 13
Data una lista di voti in trentesimi, convertili in decimi.

```js
const votiTrentesimi = [30, 24, 18, 21, 27, 15];
const votiDecimi = votiTrentesimi.map(voto => (voto / 3).toFixed(1));
console.log("Voti in trentesimi:", votiTrentesimi);
console.log("Voti in decimi:", votiDecimi);
```

## Esercizio 14
Data una lista di prezzi al supermercato, stampa ogni prezzo con l'IVA al 22% inclusa.

```js
const prezzi = [1.50, 2.30, 5.00, 10.00, 0.80];
const prezziIvati = prezzi.map(prezzo => prezzo * 1.22);
console.log("Prezzi originali:", prezzi);
console.log("Prezzi con IVA:", prezziIvati);
```

## Esercizio 15
Data una lista di punteggi di un test di selezione, trova i candidati con punteggio ≥ 70.

```js
const punteggi = [45, 72, 68, 81, 90, 55, 70];
const candidatiAmmessi = punteggi.filter(p => p >= 70);
console.log("Punteggi:", punteggi);
console.log("Candidati con punteggio ≥ 70:", candidatiAmmessi);
```

## Esercizio 16
Data una lista di giorni rimanenti alla scadenza di documenti, trova il primo documento che scade entro 7 giorni.

```js
const giorniScadenza = [30, 15, 5, 20, 3, 10];
const primoInScadenza = giorniScadenza.find(g => g <= 7);
console.log("Giorni rimanenti:", giorniScadenza);
console.log("Primo documento che scade entro 7 giorni:", primoInScadenza);
```

## Esercizio 17
Data una lista di voti, verifica se sono stati tutti positivi.

```js
const voti = [6, 7, 8, 5, 9, 6];
const tuttiPositivi = voti.every(voto => voto > 5);
console.log("Voti:", voti);
console.log("Tutti positivi:", tuttiPositivi);
```
