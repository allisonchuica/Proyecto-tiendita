(() => {
    let vpagina = 10
    let vfilaspagina = 10
    
    const mostrarPedidos = () => {
        const ruta = window.rutaServicio + "pedidoslistacompletopost.php"
    
        // Los datos se encapsulan en un objeto FormData
        let formData = new FormData()
        formData.append("pagina", vpagina)
        formData.append("filaspagina", vfilaspagina)
        // Lo que está entre comillas es el nomvre del campo que se recibe en el servicio es decir la variable de formulario $_POST ["pagina"] y $_POST ["filaspagina"] 

        //en fetch se especifica el metodo POST y se envia el objeto FormData mediante body
        fetch(ruta, {
            method: "POST",
            body: formData
        })
        .then((response) => response.json())
        .then((result) => {
            console.log(result)
        })
    }
    
    mostrarPedidos()
    
})()