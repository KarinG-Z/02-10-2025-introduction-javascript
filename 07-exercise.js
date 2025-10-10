// Ejercicio 7: Array de Números y Promedio
// Lista de 5 notas
let notas = [3.5, 4.0, 4.2, 4.8, 5.0];
let suma = 0;
// Recorrer el array y sumar todas las notas
for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
}
// Calcular el promedio (suma total divido con la cantidad de elementos)
let promedio = suma / notas.length;

console.log("Notas:", notas);
console.log("Suma total:", suma);
console.log("Promedio:", promedio);