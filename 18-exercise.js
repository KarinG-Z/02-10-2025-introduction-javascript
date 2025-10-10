// Ejercicio 18: Comparación de Arrays
let a = [1, 2, 3];
let b = [1, 2, 3];
// Comparación de arrays
console.log("a === b:", a === b);
/*
a === b es FALSE porque en JS, los arrays son objetos y cuando se compara objetos con ===,
estás comparando las referencias en memoria y no el contenido.Aunque ambos arrays tienen los mismos elementos, son dos objetos diferentes almacenados en 
diferentes ubicaciones de memoria. Por eso la comparación devuelve false.
Para comparar el contenido de 2 arrays, necesitaríamos una función que compare elemento por elemento.
*/