// Ejercicio 20: Conversión de Tipos
// Conversiones de tipos
let stringToNumber = Number("123");
let numberToString = String(123);
let zeroToBoolean = Boolean(0);
let emptyStringToBoolean = Boolean("");
console.log('"123" → número:', stringToNumber, "| Tipo:", typeof stringToNumber);
console.log("123 → string:", numberToString, "| Tipo:", typeof numberToString);
console.log("0 → booleano:", zeroToBoolean, "| Tipo:", typeof zeroToBoolean);
console.log('"" → booleano:', emptyStringToBoolean, "| Tipo:", typeof emptyStringToBoolean);