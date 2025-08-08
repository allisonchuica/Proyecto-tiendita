"use strict"
window.rutaServicio = "http://localhost/actual/servicio/"
//Así se define una variable global para todo el proyecto

class HeaderComponent extends HTMLElement{
    connectedCallback (){
        const titulo=this.getAttribute("titulo")
        this.innerHTML=`
        <header class="page-header">
            <div class="container">
                <h2>${titulo}</h2>
            </div>
        </header>
        `
    }
}


customElements.define("header-component", HeaderComponent)
const agregarItemCarrito =(itemCarrito, cantidadProducto) =>{
    itemCarrito.cantidad= cantidadProducto
    itemCarrito.precio = itemCarrito.preciorebajado ===0? itemCarrito.precio: itemCarrito.preciorebajado
    console.log (itemCarrito)
    let carrito =[]
    if(sessionStorage.getItem("carritocompras")){
        carrito= JSON.parse(sessionStorage.getItem("carritocompras"))
        let posicion= -1
        for(let i=0; i<carrito.length; i++){
            if(carrito[i].idproducto ===itemCarrito.idproducto){
                posicion=i    
                break
            }
        }
        if(posicion !== -1){//si encuentra e producto
            carrito[posicion].cantidad += cantidadProducto
        }
        else{//si no lo encuentra en e carrito
            carrito.push(itemCarrito)
        } 
    }
    else{//si el carrito anda vacío
        carrito.push(itemCarrito)
    }
    

    sessionStorage.setItem("carritocompras", JSON.stringify(carrito))
}


const agregarEmpleadoSeleccionado =(itemEmpleado) =>{
    console.log (itemEmpleado)
    let empleado =[]
    if(sessionStorage.getItem("empleadosseleccionados")){
        empleado= JSON.parse(sessionStorage.getItem("empleadosseleccionados"))
        let posicion= -1
        for(let i=0; i<empleado.length; i++){
            if(empleado[i].idempleado ===itemEmpleado.idempleado){
                posicion=i    
                break
            }
        }
        if(posicion === -1){
            empleado.push(itemEmpleado)//si encuentra e producto
        }
    }
    else{//si el carrito anda vacío
        empleado.push(itemEmpleado)
    }
    

    sessionStorage.setItem("empleadosseleccionados", JSON.stringify(empleado))
}
const menuItems = [
    {ubicacion: "1",nombre: "", ruta: "pages/inicio.html", script: "js/inicio.js"},
    {ubicacion: "1",nombre: "Quiénes Somos", ruta: "pages/quienessomos.html"},
    {ubicacion: "1",nombre: "Inversiones", ruta: "pages/inversiones.html"},
    {ubicacion: "1",nombre: "Proveedores", ruta: "pages/proveedores.html", script: "js/proveedores.js"},
    {ubicacion: "1",nombre: "Empleados", ruta: "pages/empleados.html", script: "js/empleados.js"},
    {ubicacion: "1",nombre: "Tienda", ruta: "pages/tienda.html", script: "js/tienda.js"},
    {ubicacion: "1",nombre: "Socios", ruta: "pages/socios.html", script: "js/socios.js"},
    {ubicacion: "1",nombre: "Pedidos", ruta: "pages/pedidos.html", script: "js/pedidos.js"},
    {ubicacion: "1",nombre: "Mapas", ruta: "pages/mapas.html", script: "https://maps.googleapis.com/maps/api/js?key=AIzaSyC-asfkQBmJ2Y0s9KIlDfVXwxsfD4KyoOw&libraries=maps&v=beta"},
    {ubicacion: "1",nombre: "Mapas 2", ruta: "pages/mapas2.html", script: "js/mapas2.js"},
    {ubicacion: "1",nombre: "Directores", ruta: "pages/directores.html", script: "js/directores.js"},
    {ubicacion: "2",nombre: "Carrito", ruta: "pages/carrito.html", script: "js/carrito.js", titulo: "Carrito de Compras",
        icono:"bi bi-basket"},
    {ubicacion: "2",nombre: "Iniciar sesión", ruta: "pages/iniciarsesion.html", script: "js/iniciarsesion.js", titulo: "Acceso de Usuario",
        icono:"bi bi-person"},
    {ubicacion: "2",nombre: "Seleccionados", ruta: "pages/seleccionados.html", script: "js/seleccionados.js", titulo: "Acceso a Seleccionados",
            icono:"bi bi-people"},
]

const menuMain = document.getElementById("menu-main")
const menuRight= document.getElementById("menu-right")
let mainContent = document.getElementById("main-content")

menuItems.map((item) => {
    let menuItem = document.createElement("li")
    menuItem.classList.add("nav-item")
    let menuLink = document.createElement("a")
    menuLink.classList.add("nav-link")
    menuLink.href = "#"
    menuLink.innerHTML = item.nombre

    if (item.titulo){
        menuLink.setAttribute("title", item.titulo)
    }

    if (item.icono){
        let icono =document.createElement("i")
        icono.setAttribute("class", item.icono)
        icono.style.marginRight="5px"
        menuLink.prepend(icono)
    }
    menuItem.appendChild(menuLink)
    menuLink.addEventListener("click", () => {
        fetch(item.ruta)
        .then((response) => response.text())
        .then((data) => {
            mainContent.innerHTML = data
            if(item.script){
                let script = document.createElement("script")
                script.src = item.script
                mainContent.appendChild(script)
            }
        })
        menuMain.querySelectorAll("li a").forEach((link)=>{
            link.classList.remove("active")
        })
        menuRight.querySelectorAll("li a").forEach((link)=>{
            link.classList.remove("active")
        })

        menuLink.classList.add("active")
    })
    if(item.ubicacion==="1"){
        menuMain.appendChild(menuItem)
    }
    else if(item.ubicacion==="2"){
        menuRight.appendChild(menuItem)
    }
})
menuMain.querySelectorAll("li a")[0].click()









