// Ejercicio 16: Destructuring en Objetos
// recrear el objeto del ejercicio 15
let coche = {
    marca: "Toyota",
    modelo: "Corolla",
    año: 2020,
    info: function() {
        return `${this.marca} ${this.modelo} (${this.año})`;
    }
};
// Destructuring para extraer marca y año
let { marca, año } = coche;
console.log("Marca:", marca);
console.log("Año:", año);