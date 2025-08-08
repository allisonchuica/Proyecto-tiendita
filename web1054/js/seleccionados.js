(() =>  {
    let seleccionado = []
    let alertaSeleccionado= document.getElementById("alerta-seleccionado")
    alertaSeleccionado.style.display="none"


    const habilitarEliminar =()=>{
        let iconosEliminar = document.querySelectorAll(".icono-eliminar")
    iconosEliminar.forEach((icono, index) =>{
        icono.addEventListener("click",()=>{
            seleccionado.splice(index,1)
            sessionStorage.setItem("empleadosseleccionados", JSON.stringify(seleccionado))
            dibujarSeleccionados()
        })
    })
    }
    const dibujarSeleccionados =()=>{
    seleccionado =JSON.parse(sessionStorage.getItem("empleadosseleccionados"))
    console.log(seleccionado)
    let contenidoTabla = "" 
    seleccionado.map(item => {
        //console.log(item.nombrecontacto);
        let fila = "<tr>"
        fila += "<td>" + item.idempleado + "</td>"
        fila += "<td>" + item.nombres + "</td>"
        fila += "<td>" + item.apellidos + "</td>"
        fila += "<td>" + item.cargo + "</td>"
        fila += "<td>" + item.ciudad + "</td>"       
        fila += "<td><i class='bi bi-x-lg icono-eliminar' title='Eliminar'></i></td>"
        fila += "</tr>"
        contenidoTabla += fila;
    })
    document.getElementById("tbody-seleccionados").innerHTML = contenidoTabla
    habilitarEliminar()
    }
    dibujarSeleccionados()


    document.getElementById("btnVaciarCarrito").addEventListener("click",()=>{
        sessionStorage.removeItem("empleadosseleccionados")
        document.getElementById("tbody-seleccionados").innerHTML=""
        seleccionado= []
        alertaSeleccionado.style.display="block"
    })
})()