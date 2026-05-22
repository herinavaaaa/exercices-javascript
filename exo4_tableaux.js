// Exercice 4 : Tableaux
const notes = [12, 8, 15, 17, 9, 14, 11, 18, 6, 13];
const moyenne = notes.reduce((acc, val) => acc + val, 0) / notes.length;
console.log("Moyenne :", moyenne.toFixed(2));
console.log("Notes >= 10 :", notes.filter(n => n >= 10));
console.log("Max :", Math.max(...notes), "| Min :", Math.min(...notes));
