const esercizio = parseInt(prompt("Che esercizio vuoi fare? (1-24)"));

switch (esercizio) {
    case 1: es01(); break;
    case 2: es02(); break;
    case 3: es03(); break;
    case 4: es04(); break;
    case 5: es05(); break;
    case 6: es06(); break;
    case 7: es07(); break;
    case 8: es08(); break;
    case 9: es09(); break;
    case 10: es10(); break;
    case 11: es11(); break;
    case 12: es12(); break;
    case 13: es13(); break;
    case 14: es14(); break;
    case 15: es15(); break;
    case 16: es16(); break;
    case 17: es17(); break;
    case 18: es18(); break;
    case 19: es19(); break;
    case 20: es20(); break;
    case 21: es21(); break;
    case 22: es22(); break;
    case 23: es23(); break;
    case 24: es24(); break;
    default: alert("Esercizio non valido");
}


function es01() {
    // data una lista di prezzi originali, 
    // applica uno sconto del 20% a ciascun prodotto
    console.log("-- Esercizio 1 --");
    console.log("Data una lista di prezzi originali, applica uno sconto del 20% a ciascun prodotto");

    const prices = [100, 200, 320, 1500];
    const newPrices = prices.map(price => price * 0.8);
    console.log('Prezzi originali:', prices);
    console.log('Prezzi scontati:', newPrices);
}


function es02() {
    //  data una lista di voti di esami,
    //  trova il primo esame non superato
    console.log("-- Esercizio 2 --");
    console.log("Data una lista di voti di esami, trova il primo esame non superato");
    const voti = [19, 22, 12, 30, 18, 9]
    const primoVotoInsufficiente = voti.find(voto => voto < 18);
    console.log('Voti originali:', voti);
    console.log('Primo voto insufficiente:', primoVotoInsufficiente);
}

function es03() {
    // data una lista di consumi elettrici giornalieri in kWh, stampa ogni consumo. Usa console.warn per i consumi alti
    console.log("-- Esercizio 3 --");
    console.log("Data una lista di consumi elettrici giornalieri in kWh, stampa ogni consumo. Usa console.warn per i consumi alti");
    const consumi = [3, 5, 2, 12, 3, 4, 8, 2, 10, 5, 7, 9]
    consumi.forEach(consumo => consumo > 9 ? console.warn(consumo) : console.log(consumo));
}

function es04() {
    //data una lista di nomi, trova solo quelli che hanno una lunghezza tra 3 e 5 caratteri
    console.log("-- Esercizio 4 --");
    console.log("Data una lista di nomi, trova solo quelli che hanno una lunghezza tra 3 e 5 caratteri");
    const nomi = ["Luca", "Maria", "Giovanni", "Giuseppe", "Sara", "Elena", "Andrea"]
    const nomiValidi = nomi.filter(nome => nome.length >= 3 && nome.length <= 5);
    console.log("Nomi originali:", nomi);
    console.log("Nomi validi:", nomiValidi);
}

function es05() {
    //data una lista di parole, verifica che nessuna abbia un carattere maiuscolo
    console.log("-- Esercizio 5 --");
    console.log("Data una lista di parole, verifica che nessuna abbia un carattere maiuscolo");
    const parole = ["ciao", "mondo", "BOOLEAN", "js", "Arrow"]
    const parolaSenzaMaiuscolo = parole.every(parola => parola === parola.toLowerCase());
    console.log("Parole originali:", parole);
    console.log("Parole senza maiuscolo:", parolaSenzaMaiuscolo);
}

function es06() {
    //data una lista di città, verifica se c'è qualche città composta da più parole (es. 'New York')
    console.log("-- Esercizio 6 --");
    console.log("Data una lista di città, verifica se c'è qualche città composta da più parole (es. 'New York')");
    const citta = ["Roma", "Vibo Valenzia", "Napoli", "Catania", "Torino", "Barcellona Pozzo Di Gotto"]
    const cittaConSpazi = citta.filter(citta => citta.includes(" "));
    console.log("Città originali:", citta);
    console.log("Città con spazi:", cittaConSpazi);
}

function es07() {
    //data una lista di calorie consumate, convertile in kJ
    console.log("-- Esercizio 7 --");
    console.log("Data una lista di calorie consumate, convertile in kJ");
    const calorie = [100, 200, 300, 400, 500]
    const kj = calorie.map(caloria => caloria * 4.184);
    console.log("Calorie originali:", calorie);
    console.log("Calorie in kJ:", kj);
}

function es08() {
    console.log("-- Esercizio 8 --");
    console.log("Data una lista di ore lavorate ogni giorno della settimana, stampa per ogni giorno il tempo relativo lavorato, in minuti");
    const ore = [8, 7.5, 6, 9, 8, 5, 0];
    const minuti = ore.map(ora => ora * 60);
    minuti.forEach(minuto => console.log(minuto));
    console.log("Ore originali:", ore);
}

function es09() {
    console.log("-- Esercizio 9 --");
    console.log("Data una lista di valutazioni (1-5 stelle), trova solo le recensioni con più di 4 stelle");
    const valutazioni = [3, 5, 2, 5, 4, 5, 1, 4];
    const migliori = valutazioni.filter(v => v > 4);
    console.log("Valutazioni originali:", valutazioni);
    console.log("Recensioni con più di 4 stelle:", migliori);
}

function es10() {
    console.log("-- Esercizio 10 --");
    console.log("Data una lista di stati di prenotazione, trova la prima prenotazione annullata");
    const prenotazioni = ["confermata", "in attesa", "annullata", "confermata", "annullata"];
    const primaAnnullata = prenotazioni.find(stato => stato === "annullata");
    console.log("Prenotazioni:", prenotazioni);
    console.log("Prima prenotazione annullata:", primaAnnullata);
}

function es11() {
    console.log("-- Esercizio 11 --");
    console.log("Data una lista di test (true/false), verifica se sono stati tutti superati");
    const test = [true, true, false, true, true];
    const tuttiSuperati = test.every(t => t === true);
    console.log("Test:", test);
    console.log("Tutti superati:", tuttiSuperati);
}

function es12() {
    console.log("-- Esercizio 12 --");
    console.log("Data una lista di temperature medie giornaliere, verifica se c'è almeno un giorno in cui la temperatura è andata sotto 0");
    const temperature = [5, -2, 3, 0, 7, -1, 4];
    const sottoZero = temperature.some(t => t < 0);
    console.log("Temperature:", temperature);
    console.log("Almeno un giorno sotto 0:", sottoZero);
}

function es13() {
    console.log("-- Esercizio 13 --");
    console.log("Data una lista di voti in trentesimi, convertili in decimi");
    const votiTrentesimi = [30, 24, 18, 21, 27, 15];
    const votiDecimi = votiTrentesimi.map(voto => (voto / 3).toFixed(1));
    console.log("Voti in trentesimi:", votiTrentesimi);
    console.log("Voti in decimi:", votiDecimi);
}

function es14() {
    console.log("-- Esercizio 14 --");
    console.log("Data una lista di prezzi al supermercato, stampa ogni prezzo con l'IVA al 22% inclusa");
    const prezzi = [1.50, 2.30, 5.00, 10.00, 0.80];
    const prezziIvati = prezzi.map(prezzo => prezzo - (prezzo * 22 / 100));
    console.log("Prezzi originali:", prezzi);
    console.log("Prezzi con IVA:", prezziIvati);
}

function es15() {
    console.log("-- Esercizio 15 --");
    console.log("Data una lista di punteggi di un test di selezione, trova i candidati con punteggio ≥ 70");
    const punteggi = [45, 72, 68, 81, 90, 55, 70];
    const candidatiAmmessi = punteggi.filter(p => p >= 70);
    console.log("Punteggi:", punteggi);
    console.log("Candidati con punteggio ≥ 70:", candidatiAmmessi);
}

function es16() {
    console.log("-- Esercizio 16 --");
    console.log("Data una lista di giorni rimanenti alla scadenza di documenti, trova il primo documento che scade entro 7 giorni");
    const giorniScadenza = [30, 15, 5, 20, 3, 10];
    const primoInScadenza = giorniScadenza.find(g => g <= 7);
    console.log("Giorni rimanenti:", giorniScadenza);
    console.log("Primo documento che scade entro 7 giorni:", primoInScadenza);
}

function es17() {
    console.log("-- Esercizio 17 --");
    console.log("Data una lista di voti, verifica se sono stati tutti positivi");
    const voti = [6, 7, 8, 5, 9, 6];
    const tuttiPositivi = voti.every(voto => voto > 5);
    console.log("Voti:", voti);
    console.log("Tutti positivi:", tuttiPositivi);
}