// Ejercicio 9: Insertar en Posición Específica (splice())
let frutas = ["manzana", "pera", "uva"];
// el splice (posición, elementos a eliminar, elemento a insertar)
// En la posición 1 (segunda posición), se eliminan 0 elementos y se inserta la "naranja"
frutas.splice(1, 0, "naranja");
console.log("resultado:", frutas);