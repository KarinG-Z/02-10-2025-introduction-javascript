// Ejercicio 24: .reduce() — Sumar elementos
const valores = [10, 20, 30, 40];
// Usar .reduce() para calcular la suma total
const sumaTotal = valores.reduce((acumulador, valorActual) => {
    return acumulador + valorActual;
}, 0); // 0 es el valor inicial del acumulador
console.log("Array:", valores);
console.log("Suma total:", sumaTotal);