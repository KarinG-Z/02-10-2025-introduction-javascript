// Ejercicio 6: Ciclo while con Conteo Regresivo Condicional
let numero = 15;
// Ciclo
while (numero >= 0) {
    // verificar si es múltiplo de 3 - resudio 0 de la división entre 3
    if (numero % 3 === 0) {
        console.log(numero);
    }
    numero--; // decrementar el número
}