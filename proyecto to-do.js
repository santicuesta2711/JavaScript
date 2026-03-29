let tareas = [
    {id: 1, texto: "aorender javaScript", completada: false},
    {id: 2, texto: "Hacer ejercicios codewars", completada: true},
    {id: 3, texto: "subir codigo a GitHub", completada: false}
]

const mostrarTareas = () => {
    console.log("\n======== mis tareas=========")
    tareas.forEach (tarea => {
        const estado = tarea.completada ? "si" : "no"
        console.log (`[${estado}] [${tarea.id}] [${tarea.texto}]`)
    })
    console.log("=======================================\n")
}
const agregarTarea = (texto) => {
    const nuevoId = tareas.length > 0
    ? Math.max(...tareas.map(t => t.id)) + 1
    :1

    const nuevaTarea = {
        id: nuevoId,
        texto: texto,
        completada: false
    }
    tareas.push(nuevaTarea)
    console.log(`si Tarea agregada: "${texto}"`)
}

const completarTarea = (id) => {
    const tarea = tareas.find (t => t.id === id)
    
    if (tarea){
        tarea.completada = true
        console.log (`si tarea ${id}completada`)
    } else {
        console.log (`no tarea ${id} no encontrada`)
    }
}

const eliminarTarea = (id) => {
    const tareaExiste = tareas.some (t => t.id === id)
    if (tareaExiste){
        tareas = tareas.filter (t => t.id !== id)
        console.log (`borrar tarea ${id} eliminada`)
    }else {
        console.log(`no tarea ${id} no encontrada`)
    }
}

const tareasPendientes =() => {
    return tareas.filter (t => !t.completada)
}

const TareasCompletadas =() => {
    return tareas.filter (t => t.completada)
}

const estadisticas = () => {
    const total = tareas.length
    const completadas = TareasCompletadas(). length
    const pendientes = tareasPendientes().length
    const porcentaje = total > 0? (completadas/ total * 100): 0


console.log ("\n ESTADISTICAS")
console.log (`Total: ${total}`)
console.log(`completadas: ${completadas}`)
console.log(`prendientes: ${pendientes}`)
console.log(`progreso: ${porcentaje.toFixed(1)}%\n`)

}  

mostrarTareas()

agregarTarea ("practicar react")
mostrarTareas()

completarTarea(1)
mostrarTareas()

eliminarTarea(2)
mostrarTareas()

estadisticas()

console.log ("pendientes:", tareasPendientes())
console.log ("completadas:", TareasCompletadas())
