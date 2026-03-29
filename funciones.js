function sumarTradicional (a, b) {
    return a + b
}
const sumarArrow = (a, b) => a + b

console.log ("suma traducional:", sumarTradicional (5, 3));
console.log ("suma arrow:", sumarArrow (5, 3))

const duplicar = num => num *2

console.log("\nDuplicar 10:", duplicar (10));

const crearPersona = (nombre, edad) => ({
    nombre: nombre,
    edad: edad,
    activo: true
})

console.log ("\nPersona:", crearPersona ("santiago", 25))

const calcularDescuento = (precio, porcentaje) => {
    const descuento = precio * (porcentaje / 100)
    const precioFinal = precio - descuento
    return {
        precioOriginal: precio,
        descuento: descuento,
        precioFinal: precioFinal
    }
}

console.log("\nDescuento:", calcularDescuento(1000, 20))

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]


const pares = numeros.filter (num => num %2 ===0 );
const triplicados = numeros.map (num => num *3);
const suma = numeros.reduce ((total, num) => total + num, 0);

console.log ("\nPares:", pares)
console.log ("triplicados:", triplicados)
console.log("suma total:", suma)


const usuarios = [
    {nombre: "ana", edad: 17, activo: true},
    {nombre: "carlos", edad: 25, activo: true},
    {nombre: "maria", edad: 30, activo: false},
    {nombre: "jose", edad: 16, activo: true}
]

const usuariosValidos = usuarios
.filter (u => u.edad > 18 && u.activo)
.map (u => u.nombre)

console.log ("\nUsuarios validos (>18 y activos):", usuariosValidos);

