// Ejercicio 13: .map() + Multiplicación Condicional
let numeros = [1, 2, 3, 4, 5, 6];
// duplicar los números pares
let resultado = numeros.map(numero => {
// Si es par (residuo 0 al dividir entre 2), se duplica, sino se deja igual
    return numero % 2 === 0 ? numero * 2 : numero;
});
console.log("Array original:", numeros);
console.log("Array transformado:", resultado);