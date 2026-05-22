// Exercice 3 : Fonctions
function factorielle(n) {
    if (n <= 1) return 1;
    return n * factorielle(n - 1);
}
function isPremier(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log("Factorielle de 5 :", factorielle(5));
console.log("13 est premier :", isPremier(13));
