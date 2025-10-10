// Ejercicio 17: Array de Objetos + Búsqueda
// lista de personas
let personas = [
    { nombre: "Karina", edad: 21 },
    { nombre: "Luisa", edad: 23 },
    { nombre: "Antonella", edad: 38 },
    { nombre: "Alejandra", edad: 31 }
];
// Búsqueda manual de la primera persona mayor de 30 años
let personaEncontrada = null;

for (let i = 0; i < personas.length; i++) {
    if (personas[i].edad > 30) {
        personaEncontrada = personas[i];
        break; // encontrar solo la primera
    }
}
console.log("La primer persona mayor de 30 años es:", personaEncontrada);