const miNombre = "santiago"
console.log("Mi nombre es:", miNombre)
let edadActual = '25'
const aniodenacimiento = "2000"

console.log (`tengo ${edadActual} años, naci en ${aniodenacimiento}`)

const persona = {
  nombre: "pepe",
  apellido: "juan",
  edad: "30",
  ciudad: "buenos aires",
  profesion: "desarrollador"
}

console.log("objeto persona:",persona)
const {nombre, ciudad} = persona
console.log (`${nombre} vive en ${ciudad}`)

const personaconemail = {...persona, email: "juan@email.com"}

console.log ("personaconemail:", personaconemail)


let a = 10
let b = 20


console.log ("antes:", {a,b})
; [a, b] = [b, a]
console.log("despues:",{a,b})
