(() => {
    let btnBuscar = document.getElementById("btn-buscar")
    let textoBuscar = document.getElementById("texto-buscar")
    let textoBusqueda=""
    btnBuscar.addEventListener("click", () => {
        textoBusqueda = textoBuscar.value //value lee el contenido de la caja de texto
        console.log(textoBusqueda)
        mostrarEmpleados(textoBusqueda)
    })
    textoBuscar.addEventListener("keydown", (event) => {
        if (event.key === "Enter") { 
            let textoBusqueda = textoBuscar.value;
            console.log(textoBusqueda);
            mostrarEmpleados(textoBusqueda);
        }
    });

/*
    function mostrarProveedores(textoB) {
    }
*/ 

    const mostrarEmpleados = (textoB) => {
        fetch(window.rutaServicio + "empleadosbusqueda.php?busqueda=" + textoB)
        .then((response) => response.json())
        .then((data) => {
            console.log(data)
            let contenidoCards = "" 
            data.map(item => {
                //console.log(item.nombrecontacto);
                let card = "<div class='col'>"
                card += "<div class='card'>"
                card += "<img src='" + window.rutaServicio + "fotos-empleados/" + item.foto + "' class='card-img-top' alt='...'>"
                card += "<div class='card-body'>"
                card += "<h5 class='card-title'>" + item.nombres + " " + item.apellidos + "</h5>"
                card += "<p class='card-text'>" + item.cargo +"</p>"
                card += `
                <div class="d-flex">
                  <i class='bi bi-person-plus-fill ms-auto fs-3 icono-seleccion' title='Añadir a Seleccionados'></i>
                </div>
              `;
                card += "</div></div></div>"
                contenidoCards += card;
            })
            document.getElementById("cards-empleados").innerHTML = contenidoCards 
        })
    }


fetch(window.rutaServicio + "empleados.php")
.then((response) => response.json())
.then((data) => {
    console.log(data)

    let contenidoCards = "" 
    data.map(item => {
        //console.log(item.nombrecontacto);
        let card = "<div class='col'>"
        card += "<div class='card'>"
        card += "<img src='" + window.rutaServicio + "fotos-empleados/" + item.foto + "' class='card-img-top' alt='...'>"
        card += "<div class='card-body'>"
        card += "<h5 class='card-title'>" + item.nombres + " " + item.apellidos + "</h5>"
        card += "<p class='card-text'>" + item.cargo +"</p>"
        card += `
        <div class="d-flex">
          <i class='bi bi-person-plus-fill ms-auto fs-3 icono-seleccion' title='Añadir a Seleccionados'></i>
        </div>
      `;
        card += "</div></div></div>"
        contenidoCards += card;
    })
    document.getElementById("cards-empleados").innerHTML = contenidoCards 
    let iconosSeleccion= document.querySelectorAll("#cards-empleados .icono-seleccion")
        iconosSeleccion.forEach((iSeleccion, index) => {
            iSeleccion.addEventListener("click", () => agregarEmpleadoSeleccionado (data[index]))

        })


})})()