(()=>{
    const formLogin = document.getElementById('form-login')
    formLogin.addEventListener('submit',(event)=>{
        event.preventDefault()//evita que se recargue la pagina

        const form = event.target
        console.log(form.correotelefono.value)
        const correotelefono = form.correotelefono.value
        const clave = form.clave.value

        const ruta = window.rutaServicio + "iniciarsesion.php";
        let formData = new FormData();
        formData.append("correotelefono", correotelefono);
        formData.append("clave", clave);
        fetch(ruta, {
            method: "POST",
            body: formData
        })
        .then((response) => response.text())
        .then((result) => {
            console.log('Resultado del servidor:', result);
            evaluarInicioSesion(result.trim()); // Usamos trim() para eliminar espacios en blanco al inicio y fin de la cadena
        })
    });

    const evaluarInicioSesion = (resultado) =>{
        switch(resultado){
            case "-2":
                alert("La contraseña es incorrecta")
                break
            case "-1":
                alert("No existe la cuenta")
                break
            default:
                alert("Bienvenido")
        }
    }
})()
