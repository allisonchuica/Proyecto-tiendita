
(() => {
    const scriptElement = document.currentScript //Para obtener el objeto script que se está ejecutando
    const idproducto = scriptElement.getAttribute("codigoproducto")
    console.log(idproducto)
    fetch(window.rutaServicio + "productodetallecompleto.php?idproducto=" + idproducto)
                    .then((response) => response.json())
                    .then((dataproductosolo) => {
                        console.log(dataproductosolo)

                        document.getElementById("producto-detalle-nombre").innerHTML = dataproductosolo[0].nombre;
                        
                        document.getElementById("producto-detalle-detalle").innerHTML = dataproductosolo[0].detalle
                        document.getElementById("producto-detalle-stock").innerHTML = dataproductosolo[0].unidadesenexistencia
                        document.getElementById("producto-detalle-foto").src = window.rutaServicio + dataproductosolo[0].imagengrande
                        document.getElementById("producto-detalle-categoria").innerHTML = dataproductosolo[0].categoria
                        document.getElementById("producto-detalle-precio").innerHTML = dataproductosolo[0].precio
                        document.getElementById("producto-detalle-proveedor").innerHTML = dataproductosolo[0].proveedor
                        document.getElementById("producto-detalle-pais").innerHTML = dataproductosolo[0].pais
                        document.getElementById("producto-detalle-soporte").innerHTML = dataproductosolo[0].atencioncliente
                        document.getElementById("producto-detalle-descripcion").innerHTML = dataproductosolo[0].descripcion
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
})()