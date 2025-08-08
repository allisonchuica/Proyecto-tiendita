(() => {
    let btnBuscar = document.getElementById("btn-buscar")
    let textoBuscar = document.getElementById("texto-buscar")
    let columnaOrden=""
    let textoBusqueda=""
    let orden="ASC"
    let columnaAnterior=""
    btnBuscar.addEventListener("click", () => {
        textoBusqueda = textoBuscar.value //value lee el contenido de la caja de texto
        console.log(textoBusqueda)
        mostrarProveedores()
    })

/*
    function mostrarProveedores(textoB) {
    }
*/ 

    const mostrarProveedores = (textoB) => {
        fetch(window.rutaServicio + "proveedoresbusquedaorden.php?busqueda=" + textoBusqueda + "&columna="+ columnaOrden +"&tipoOrden="+ orden)
        .then((response) => response.json())
        .then((data) => {
            console.log(data)
            let contenidoTabla = ""
            data.map(item => {
                //console.log(item.nombrecontacto);
                let fila = "<tr>"
                fila += "<td>" + item.idproveedor + "</td>"
                fila += "<td>" + item.nombreempresa + "</td>"
                fila += "<td>" + item.nombrecontacto + "</td>"
                fila += "<td>" + item.cargocontacto + "</td>"
                fila += "<td>" + item.ciudad + "</td>"
                fila += "<td>" + item.pais + "</td>"
                fila += "</tr>"
                contenidoTabla += fila;
            })
            document.getElementById("tbody-proveedores").innerHTML = contenidoTabla   
        })
    }
    mostrarProveedores()
    let columnasOrden= document.querySelectorAll("#thead-proveedores th")
    columnasOrden.forEach(itemth =>{
        itemth.addEventListener("click", ()=>{
            columnasOrden.forEach(itemth=>{
                let iElement =itemth.querySelector("i")
                if(iElement){
                    iElement.remove()
                }
            })
            columnaOrden=itemth.getAttribute ("data-columna")
            console.log(columnaOrden)
            if (columnaAnterior != columnaOrden){
                orden="ASC"
                itemth.innerHTML +="<i class='bi bi-caret-up-fill'></i>"
            }
            else{
                orden = (orden=="ASC")? "DESC":"ASC"
                if(orden == "ASC"){
                    itemth.innerHTML +="<i class='bi bi-caret-up-fill'></i>"
                }
                else{
                    itemth.innerHTML +="<i class='bi bi-caret-down-fill'></i>"
                }
            }
            mostrarProveedores()
            columnaAnterior =columnaOrden
        })
    })
})()