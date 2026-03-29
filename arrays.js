const productos =[
    {id: 1, nombre: "notebook", precio: 500000, categoria: "tech", stock: 5},
    {id: 2, nombre: "mouse", precio: 10000, categoria: "tech", stock: 0},
    {id: 3, nombre: "teclado", precio: 20000, categoria: "tech", stock: 10},
    {id: 4, nombre: "monitor", precio: 150000, categoria: "tech", stock: 7},
    {id: 5, nombre: "webcam", precio: 17000, categoria: "tech", stock: 0},
    {id: 6, nombre:"auriculares", precio: 40000, categoria: "tech", stock: 3}

]
const nombres = productos.map(producto => producto.nombre);

console.log("1. nombres:", nombres);

const disponibles = productos.filter(producto => producto.stock > 0);

console.log("\n2. disponibles:", disponibles);

const caros = productos.filter(producto => producto.precio > 10000);

console.log("\n3. caros (>10000):", caros);

const conDescuento = productos.map( producto => ({...producto, precio: producto.precio * 0.9}));

console.log("\n4. con 10% descuento:", conDescuento);

const precioTotal = productos.reduce ((total, producto) => total + producto.precio, 0);

console.log("\n5.precio total:", precioTotal);

const productoEncontrado = productos.find (p => p.id === 3);

console.log("\n6.producto ID 3:", productoEncontrado);

const haysinStock = productos.some (p => p.stock === 0);

console.log ("\n7. ¿hay productos sin stock?:", haysinStock);

const todotieneStock = productos.every (p=> p.stock >0);

console.log ("8. ¿todos tienen stock?:", todotieneStock);

//filtrar productos//

const filtrarProductos = (categoria, precioMinimo, precioMaximo,) => {
    return productos.filter (p =>
     p.categoria === categoria &&
       p.stock > 0 &&
       p.precio > precioMinimo &&
       p.precio < precioMaximo
       
    )
}

console.log("\n9. tech entre 5000 y 20000:")
console.log (filtrarProductos("tech", 5000, 20000))

const resumenCategorias = (productos) => {
    return productos.reduce ((resumen, producto) => {
        if (resumen [producto.categoria]){
            resumen [producto.categoria]++
        }else {
            resumen [producto.categoria]= 1
        }
        return resumen
    },{})
}

console.log ("\n10. resumen categorias:");
console.log (resumenCategorias(productos));