//Clase nuevos productos (objetos)
class Producto {
    constructor (id,nombre,precio,categoria,stock,descuentoAplicado = false){
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;
        this.descuentoAplicado = descuentoAplicado;
    }

    descontar(descuento){
        if(descuento > 0 && descuento < 100 && this.descuentoAplicado === false){
        let precioFinal = this.precio * (1 - descuento/100);
        this.precio = precioFinal;
        this.descuentoAplicado = true;
        }
    }
}

const productosGuardados = JSON.parse(localStorage.getItem("productosEnStock"));

//Array de productos
const productosEnStock = productosGuardados
    ? productosGuardados.map(producto => new Producto(
        producto.id,
        producto.nombre,
        producto.precio,
        producto.categoria,
        producto.stock,
        producto.descuentoAplicado
    ))
    :[
    new Producto ("1","Remera",10000,"Indumentaria",true),
    new Producto ("2","Pantalon",15000,"Indumentaria",true),
    new Producto ("3","Zapatillas",40000,"Calzado",true),
    new Producto ("4","Campera",25000,"Indumentaria",true),
    new Producto ("5","Buzo",20000,"Indumentaria",true),
];

const compradosGuardados = JSON.parse(localStorage.getItem("comprados"));
//Array para productos comprados
const comprados = (compradosGuardados ?? []).map(producto => new Producto(
    producto.id,
    producto.nombre,
    producto.precio,
    producto.categoria,
    producto.stock,
    producto.descuentoAplicado
))

//Variables de html
let productosDisponibles = document.getElementById("productosDisponibles")

let carrito = document.getElementById("carrito")

let inputBusqueda = document.getElementById("busqueda")

let inputId = document.getElementById("id")

let inputProducto = document.getElementById("nombre")

let inputPrecio = document.getElementById("precio")

let inputCategoria = document.getElementById("categoria")

let botonAgregar = document.getElementById("agregar")

//Funcion para mostrar el array productosEnStock
function mostrarProductos(productosEnStock, contenedorProductos,accion){
    contenedorProductos.innerHTML = "";
    productosEnStock.forEach( producto =>{
        const{id,nombre,precio,categoria} = producto;
        let contenedor = document.createElement("div")
        contenedor.className ="card"
        contenedor.innerHTML = `<span>ID: ${id}</span>
                                <h3>Producto: ${nombre}</h3>
                                <h4>Precio: $ ${precio}</h4>
                                <h5>Categoria: ${categoria}</h5>
                                <button>${accion === "comprar" ? "Comprar" : "Eliminar"}</button>`
        let boton = contenedor.querySelector("button")
        if(accion === "comprar"){
        boton.addEventListener("click", ()=> {
            comprarProducto(producto)
        })} else if (accion === "eliminar"){
        boton.addEventListener("click", ()=> {
        eliminarProducto(producto)
        })
        }
                                
        contenedorProductos.appendChild(contenedor)
    })
}

mostrarProductos(productosEnStock,productosDisponibles,"comprar");
mostrarProductos(comprados,carrito,"eliminar");

//Funcion para guardar los productos disponibles y los productos dentro del carrito en localStorage
function guardarStorage() {
    localStorage.setItem("productosEnStock", JSON.stringify(productosEnStock));
    localStorage.setItem("comprados", JSON.stringify(comprados));
}

//Funcion para comprar productos vinculada al boton de mostrarProductos
function comprarProducto(producto){
    let posicion = productosEnStock.indexOf(producto);
    let productoComprado = productosEnStock.splice(posicion,1)[0]
    comprados.push(productoComprado)
    producto.stock = false;

    guardarStorage();
    mostrarProductos(productosEnStock,productosDisponibles,"comprar");
    mostrarProductos(comprados,carrito,"eliminar");
}

//Funcion para eliminar productos vinculada al boton de mostrarProductos 
function eliminarProducto(producto){
    let posicion = comprados.indexOf(producto);
    let productoComprado = comprados.splice(posicion,1)[0]
    productosEnStock.push(productoComprado);
    producto.stock = true;

    guardarStorage();
    mostrarProductos(productosEnStock, productosDisponibles,"comprar");
    mostrarProductos(comprados,carrito,"eliminar")
}

//Funcion para buscar productos con la barra de busqueda
function buscarProducto(){
    let productoBuscado = inputBusqueda.value.toLowerCase();
    let resultado = productosEnStock.filter((producto) => producto.nombre.toLowerCase().includes(productoBuscado) || producto.categoria.toLowerCase().includes(productoBuscado));
    mostrarProductos(resultado,productosDisponibles,"comprar")
}

inputBusqueda.addEventListener("input", buscarProducto);

//Funcion para agregar productos a productosEnStock
function agregarProducto(){
    let id = parseInt(inputId.value);
    let producto = inputProducto.value;
    let precio = parseInt(inputPrecio.value);
    let categoria = inputCategoria.value;
    let nuevoProducto = new Producto(id,producto,precio,categoria,true);
    productosEnStock.push(nuevoProducto);
    guardarStorage();
    mostrarProductos(productosEnStock,productosDisponibles,"comprar");
    inputId.value = "";
    inputProducto.value = "";
    inputPrecio.value = "";
    inputCategoria.value = ""
}

botonAgregar.addEventListener("click", agregarProducto);



