// Ejercicio 10: Función con Parámetro por Defecto
// Función con parámetro por defecto
function saludar(nombre = "Visitante") {
    return `Hola, ${nombre}`;
}
// Prueba
console.log(saludar()); // sin argumento
console.log(saludar("Ana")); // con argumento