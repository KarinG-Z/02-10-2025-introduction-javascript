// Ejercicio 11: Función que Verifique Edad
function puedeVotar(edad) {
    // se retorna a true si la edad es mayor o igual a 18, y es false en el caso contrario
    return edad >= 18;
}
// Prueba
console.log("18 años:", puedeVotar(18)); // true
console.log("17 años:", puedeVotar(17)); // false
console.log("25 años:", puedeVotar(25)); // true