// Ejercicio 23: .find() — Buscar un número específico
const numeros = [3, 5, 7, 9, 11];
// Buscar el número 7 usando .find()
const numeroEncontrado = numeros.find(numero => numero === 7);
// Verificar si si se encontró
if (numeroEncontrado !== undefined) {
    console.log("Encontrado");
} else {
    console.log("No encontrado");
}