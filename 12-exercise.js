// Ejercicio 12: Función Flecha que Cuente Vocales
const contarVocales = (texto) => {
    let contador = 0;
    const vocales = "aeiou";
    // Convertir a minúsculas para hacer la comparación
    texto = texto.toLowerCase();
    // Recorrer cada letra del texto
    for (let letra of texto) {
        if (vocales.includes(letra)) {
            contador++;
        }
    }
    
    return contador;
};
// Prueba
console.log("'Karina Gutierrez' tiene:", contarVocales("Karina Gutiérrez"), "vocales");
console.log("'JavaScript' tiene:", contarVocales("JavaScript"), "vocales");