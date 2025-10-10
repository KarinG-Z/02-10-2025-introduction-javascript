// Ejercicio 14: .filter() + Condición Compleja
let nombres = ["ana", "luis", "pedro", "sol", "andres"];
// Filtrar los nombres con más de 4 letras y que tengan la letra "a"
let resultado = nombres.filter(nombre => {
    return nombre.length > 4 && nombre.includes("a");
});

console.log("Array original:", nombres);
console.log("Nombres filtrados:", resultado);