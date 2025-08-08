(() =>  {
    const formInsert= document.getElementById("form-insert")
    const formUpdate= document.getElementById("form-update")
    const formDelete= document.getElementById("form-delete")
    
    const llenarTabla =()=>{
    fetch(window.rutaServicio + "directores.php")
.then((response) => response.json())
.then((data) => {
    console.log(data)
    let contenidoTabla = "" 
    data.map(item => {
        //console.log(item.nombrecontacto);
        let fila = "<tr>"
        fila += "<td class='text-center'>" + item.iddirector + "</td>"
        fila += "<td>" + item.nombres + "</td>"
        fila += "<td>" + item.peliculas + "</td>"
        fila += "<td><i class='bi bi-pencil icono-editar' title='Editar'data-bs-toggle='modal' data-bs-target='#update-modal'></i></td>"
        fila += "<td><i class='bi bi-x-lg icono-eliminar' title='Eliminar'data-bs-toggle='modal' data-bs-target='#delete-modal'></i></td>"
        fila += "</tr>"
        contenidoTabla += fila;
    })
    document.getElementById("tbody-directores").innerHTML = contenidoTabla   
    let iconosEditar =document.querySelectorAll("#tbody-directores .icono-editar")
    iconosEditar.forEach((icono, index)=>{
        icono.addEventListener("click",()=>{
            console.log (data[index].nombres)
            document.getElementById("actualizar-iddirector").value = data[index].iddirector
            document.getElementById("actualizar-nombres").value = data[index].nombres
            document.getElementById("actualizar-peliculas").value = data[index].peliculas
        })
    })
    let iconosEliminar =document.querySelectorAll("#tbody-directores .icono-eliminar")
    iconosEliminar.forEach((icono, index)=>{
        icono.addEventListener("click",()=>{
            console.log (data[index].nombres)
            document.getElementById("eliminar-iddirector").value = data[index].iddirector
            document.getElementById("eliminar-nombres").value = data[index].nombres
            document.getElementById("eliminar-peliculas").value = data[index].peliculas
        })
    })

    })
    }
    llenarTabla()

    const insertDirector =(event)=>{
        event.preventDefault()
        const nombres =document.getElementById("director-nombres").value
        const peliculas =document.getElementById("director-peliculas").value
        console.log(nombres + " " + peliculas)

        let formData= new FormData()
        formData.append("nombres", nombres)
        formData.append("peliculas", peliculas)

        fetch(window.rutaServicio + "directoresinsert.php",{
            method:"POST",
            body: formData
        })

        .then((response) => response.text())
        .then((data) => {
            alert("Se ha agregado un director con código " +  data)
            document.querySelector("#insert-modal .btn-close").click()
            formInsert.reset()
            llenarTabla()
        })
    }

    const updateDirector =(event)=>{
        event.preventDefault()
        const iddirector =document.getElementById("actualizar-iddirector").value
        const nombres =document.getElementById("actualizar-nombres").value
        const peliculas =document.getElementById("actualizar-peliculas").value
        let formData= new FormData()
        formData.append("iddirector", iddirector)
        formData.append("nombres", nombres)
        formData.append("peliculas", peliculas)

        fetch(window.rutaServicio + "directoresupdate.php",{
            method:"POST",
            body: formData
        })

        .then((response) => response.text())
        .then((data) => {
            alert("Se ha actualizado el director " + iddirector)
            document.querySelector("#update-modal .btn-close").click()
            formUpdate.reset()
            llenarTabla()
        })
    }

    const deleteDirector =(event)=>{
        event.preventDefault()
        const iddirector =document.getElementById("eliminar-iddirector").value
        const nombres =document.getElementById("eliminar-nombres").value
        const peliculas =document.getElementById("eliminar-peliculas").value
        let formData= new FormData()
        formData.append("iddirector", iddirector)
        formData.append("nombres", nombres)
        formData.append("peliculas", peliculas)

        fetch(window.rutaServicio + "directoresdelete.php",{
            method:"POST",
            body: formData
        })

        .then((response) => response.text())
        .then((data) => {
            alert("Se ha eliminado el director " + iddirector)
            document.querySelector("#delete-modal .btn-close").click()
            formUpdate.reset()
            llenarTabla()
        })
    }


    formInsert.addEventListener("submit",(event)=> insertDirector (event))
    formUpdate.addEventListener("submit",(event)=> updateDirector (event))
    formDelete.addEventListener("submit",(event)=> deleteDirector (event))
})()