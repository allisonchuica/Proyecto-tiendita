(() => {
    let dataproductos = []
    fetch(window.rutaServicio + "categorias.php")
        .then((response) => response.json())
        .then((data) => {
            console.log(data)
            let contenidoLista = ""
            data.map(item => {
                let itemLista = "<li class='list-group-item' title='" + item.descripcion + "'>"
                itemLista += item.nombre + " (" + item.total + ")"
                itemLista += "</li>"
                contenidoLista += itemLista;
            })
            document.getElementById("lista-categorias").innerHTML = contenidoLista

            let listaItems = document.querySelectorAll("#lista-categorias li")
            listaItems.forEach((item, index) => {
                //forEach es una estructura de repetición que recorre cada uno de los elementos
                //del arreglo de objetos lista de items que tiene la variable listaItems
                //item es una variable objeto que representa cada uno de los elementos de la lista
                //index es una variable que representa la posición de cada uno de los elementos de la lista
                item.addEventListener("click", () => {
                    //console.log(item.innerHTML + " - " + index +" - " + item.title)
                    console.log(data[index].idcategoria)
                    console.log(data[index].nombre)
                    console.log(data[index].descripcion)
                    console.log(data[index].foto)

                    document.getElementById("categoria-nombre").innerHTML = data[index].nombre
                    document.getElementById("categoria-descripcion").innerHTML = data[index].descripcion

                    listaItems.forEach(itemLista => {
                        itemLista.classList.remove("active")
                    })
                    item.classList.add("active")

                    mostrarProductos(data[index].idcategoria)
                })

            })
            listaItems[0].click()//Se simula un click en el primer elemento de la lista
        })



    const mostrarProductos = (idcategoria) => {
        fetch(window.rutaServicio + "productoscategoria.php?idcategoria=" + idcategoria)
            .then((response) => response.json())
            .then((dproductos) => {
                console.log(dproductos)
                dataproductos = dproductos
                dibujarProductos()
            })
    }

    const dibujarProductos = () => {
        let contenidoCards = ""
        dataproductos.map(item => {
            let precioMostrar = 0
            let mostrarPrecioAnterior = ""
            let porcentajeDescuentoMostrar = ""
            if (Number(item.preciorebajado) === 0) {
                precioMostrar = Number(item.precio)
            }
            else {
                precioMostrar = Number(item.preciorebajado)
                mostrarPrecioAnterior = "<span class='precio-anterior'>S/ "
                    + Number(item.precio).toFixed(2) + "</span>"
                let porcentajeDescuento = (1 - item.preciorebajado / item.precio) * 100
                porcentajeDescuentoMostrar = "<div class='precio-rebajado'>" + porcentajeDescuento.toFixed(0) + "%</div>"
            }

            let imagenProducto = window.rutaServicio + "imagenes/nofoto.jpg"
            if (item.imagenchica !== null) {
                imagenProducto = window.rutaServicio + item.imagenchica
            }

            let card = "<div class='col'>"
            card += "<div class='card h-100'>"
            card += "<img src='" + imagenProducto + "' class='card-img-top' alt='...'>"
            card += porcentajeDescuentoMostrar
            card += "<i class='bi bi-eye icono-vista-rapida' title='Vista rápida' data-bs-toggle='modal' data-bs-target='#vistaRapidaModal'></i>"
            card += "<div class='card-body'>"
            card += "<h6 class='card-title text-center'>" + item.nombre + "</h6>"
            card += "<p class='card-text text-center'>S/ " +
                precioMostrar.toFixed(2) + mostrarPrecioAnterior +" <i class='bi bi-basket icono-carrito' title='Añadir al carrito'></i></p>"
            card += "</div></div></div>"
            contenidoCards += card;
        })
        document.getElementById("cards-productos").innerHTML = contenidoCards
        let iconosCarrito = document.querySelectorAll("#cards-productos .icono-carrito")
        iconosCarrito.forEach((iCarrito, index) => {
            iCarrito.addEventListener("click", () => agregarItemCarrito (dataproductos[index], 1))

            
        })


        let iconosVistaRapida = document.querySelectorAll("#cards-productos .icono-vista-rapida")
        iconosVistaRapida.forEach((itemIcono, index) => {
            itemIcono.addEventListener("click", () => {
                console.log(dataproductos[index].idproducto)
                fetch(window.rutaServicio + "productodetallesimple.php?idproducto=" + dataproductos[index].idproducto)
                    .then((response) => response.json())
                    .then((dataproductosolo) => {
                        console.log(dataproductosolo)
                        document.getElementById("producto-detalle-nombre").innerHTML = dataproductosolo[0].nombre
                        document.getElementById("producto-detalle-detalle").innerHTML = dataproductosolo[0].detalle
                        document.getElementById("producto-detalle-stock").innerHTML = dataproductosolo[0].unidadesenexistencia
                        document.getElementById("producto-detalle-foto").src = window.rutaServicio + dataproductosolo[0].imagengrande
                        document.getElementById("producto-detalle-categoria").innerHTML = dataproductosolo[0].categoria
                        document.getElementById("producto-detalle-proveedor").innerHTML = dataproductosolo[0].proveedor
                        let precioMostrar = 0
                        let mostrarPrecioAnterior = ""
                        if (Number(dataproductosolo[0].preciorebajado) === 0) {
                            precioMostrar = Number(dataproductosolo[0].precio)
                        }
                        else {
                            precioMostrar = Number(dataproductosolo[0].preciorebajado)
                            mostrarPrecioAnterior = "<span class='precio-anterior'>S/ "
                                + Number(dataproductosolo[0].precio).toFixed(2) + "</span>"
                        }
                        document.getElementById("producto-detalle-precio").innerHTML =
                            "S/ " + precioMostrar.toFixed(2) + mostrarPrecioAnterior
                    })
            })
        })

        let imagenesCards = document.querySelectorAll("#cards-productos .card-img-top")
        imagenesCards.forEach((itemImagen, index) => {
            itemImagen.addEventListener("click", () => {
                console.log(dataproductos[index].idproducto)
                fetch("pages/detalleproducto.html")
                    .then((response) => response.text())
                    .then((data) => {
                        mainContent.innerHTML = data
                        let script = document.createElement("script")
                        script.setAttribute("codigoproducto", dataproductos[index].idproducto)
                        script.src = "js/detalleproducto.js"
                        mainContent.appendChild(script)
                    })
            })
        })

    }


    document.getElementById("btn-cuadricula").addEventListener("click", () => {
        document.getElementById("cards-productos").classList.remove("stacked")
    })
    document.getElementById("btn-stacked").addEventListener("click", () => {
        document.getElementById("cards-productos").classList.add("stacked")
    })

    document.getElementById("select-ordenar").addEventListener("change", (event) => {
        let valorSelect = event.target.value
        console.log(valorSelect)
        switch (valorSelect) {
            case "1":
                dataproductos.sort((a, b) => a.nombre.localeCompare(b.nombre))
                break
            case "2":
                dataproductos.sort((a, b) => b.nombre.localeCompare(a.nombre))
                break
        }
        dibujarProductos()
    })

})()