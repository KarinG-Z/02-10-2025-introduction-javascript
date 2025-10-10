// Ejercicio 3: Condicional con Validación de String
// Variable rol
let rol = "adminKarin";
// Condicional para validar el rol
if (rol === "adminKarin") {
    console.log("Acceso total");
} else if (rol === "user") {
    console.log("Acceso limitado");
} else if (rol === "guest") {
    console.log("Inicia sesión para continuar");
} else {
    console.log("Rol no válido");
}