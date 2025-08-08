(() =>  {
    let carrito = []
    let alertaCarrito= document.getElementById("alerta-carrito")
    alertaCarrito.style.display="none"

    const calcularSubtotal = ()=>{
        let subtotal=0
        carrito.map(item=>{
            subtotal += item.precio * item.cantidad
        })
        document.getElementById("subtotal").innerHTML= subtotal.toFixed(2)
    }
    const habilitarEliminar =()=>{
        let iconosEliminar = document.querySelectorAll(".icono-eliminar")
    iconosEliminar.forEach((icono, index) =>{
        icono.addEventListener("click",()=>{
            carrito.splice(index,1)
            sessionStorage.setItem("carritocompras", JSON.stringify(carrito))
            dibujarCarrito()
            calcularSubtotal()
        })
    })
    }
    const dibujarCarrito =()=>{
    carrito =JSON.parse(sessionStorage.getItem("carritocompras"))
    let contenidoTabla = "" 
    carrito.map(item => {
        //console.log(item.nombrecontacto);
        let fila = "<tr>"
        fila += "<td>" + item.idproducto + "</td>"
        fila += "<td>" + item.nombre + "</td>"
        fila += "<td class='text-end'>" + item.precio.toFixed(2) + "</td>"
        fila += "<td class='text-end'>" + item.cantidad + "</td>"
        fila += "<td class='text-end'>" + (item.precio*item.cantidad).toFixed(2) + "</td>"
        fila += "<td><i class='bi bi-x-lg icono-eliminar' title='Eliminar'></i></td>"
        fila += "</tr>"
        contenidoTabla += fila;
    })
    document.getElementById("tbody-carrito").innerHTML = contenidoTabla
    calcularSubtotal()
    habilitarEliminar()
    }
    dibujarCarrito()


    document.getElementById("btnVaciarCarrito").addEventListener("click",()=>{
        sessionStorage.removeItem("carritocompras")
        document.getElementById("tbody-carrito").innerHTML=""
        carrito= []
        calcularSubtotal()
        alertaCarrito.style.display="block"
    })
})()