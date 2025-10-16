// Ejercicio 22: .filter() — Filtrar palabras largas
const palabras = ["sol", "montaña", "mar", "cielo"];
// Filtrar las palabras que tengan más de 4 letras
const palabrasLargas = palabras.filter(palabra => palabra.length > 4);
console.log("Original:", palabras);
console.log("Palabras con más de 4 letras:", palabrasLargas);