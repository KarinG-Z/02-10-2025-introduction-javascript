// Ejercicio 8: Buscar un Elemento Manualmente (sin .find())
let tecnologias = ["html", "css", "javascript", "react"];
let encontrado = false;
// Recorrer el array de forma manual
for (let i = 0; i < tecnologias.length; i++) {
    if (tecnologias[i] === "javascript") {
        console.log("¡Encontrado :D!");
        encontrado = true;
        break; // salir del ciclo cuando se encuentre
    }
}
// Sino se encontró después de recorrer todo el array entonces
if (!encontrado) {
    console.log("No encontrado");
}