(() => {
    let pagina = 0
    let botonRetroceder = document.getElementById("boton-retroceder")
    let botonAvanzar = document.getElementById("boton-avanzar")
    let totalPaginas = 0
    let totalFilas = 0
    let filaspagina = 10




    const mostrarSocios = () => {
        //fetch(window.rutaServicio + "clientespaginacion.php?pagina=" + pagina + "&filaspagina=10")
        fetch(window.rutaServicio + "clientespaginacionmejorado.php?pagina=" + pagina + "&filaspagina=" + filaspagina)
        .then((response) => response.json())
        .then((result) => {
            console.log(result)

            totalFilas = result.total
            totalPaginas = Math.ceil(totalFilas / filaspagina)

            let contenidoTabla = ""
            result.data.map(item => {
                //console.log(item.nombrecontacto);
                let fila = "<tr>"
                fila += "<td>" + item.idcliente + "</td>"
                fila += "<td>" + item.empresa + "</td>"
                fila += "<td>" + item.nombres + "</td>"
                fila += "<td>" + item.ciudad + "</td>"
                fila += "<td>" + item.pais + "</td>"
                fila += "</tr>"
                contenidoTabla += fila;
            })
            document.getElementById("tbody-socios").innerHTML = contenidoTabla   
        
        const numerosPaginacion= document.getElementById("numeros-paginacion")
        while(numerosPaginacion.children.length>2){
            numerosPaginacion.removeChild(numerosPaginacion.children[1])
        }

        for(let i = totalPaginas; i >= 1; i--){
        const nuevoNumero = document.createElement("li")
        nuevoNumero.className= "page-item"
        const vinculoNumero =document.createElement("a")
        vinculoNumero.className="page-link"
        vinculoNumero.href="#"
        vinculoNumero.innerHTML=i
        nuevoNumero.appendChild(vinculoNumero)
        numerosPaginacion.insertBefore(nuevoNumero,numerosPaginacion.children[1])
        vinculoNumero.addEventListener("click",()=>{
            pagina=i -1
            mostrarSocios()
        })
        }
        document.querySelector("#numeros-paginacion  li:nth-child("+(pagina+2)+")").className="page-item active"
    })

}
    mostrarSocios()

    botonRetroceder.addEventListener("click", () => {
        if(pagina > 0){
            pagina-- //Evita que la página sea negativa
            mostrarSocios()
        }
    })
    botonAvanzar.addEventListener("click", () => {
        if(pagina < totalPaginas - 1){
            pagina++ //Evita que la página sea mayor que el total de páginas
            mostrarSocios()
        }
    })  
})()