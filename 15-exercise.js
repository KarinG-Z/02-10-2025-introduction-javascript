// Ejercicio 15: Objeto con Método Interno
// Crear el objeto
let coche = {
    marca: "Toyota",
    modelo: "Corolla",
    año: 2020,
    // Método que retorna la información formateada
    info: function() {
        return `${this.marca} ${this.modelo} (${this.año})`;
    }
};
// Usar el método
console.log(coche.info());