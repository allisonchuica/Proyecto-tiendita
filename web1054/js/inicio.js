(() =>  {

let oficinaAmsterdam = document.getElementById("oficina-amsterdam")
let oficinaLosangeles = document.getElementById("oficina-losangeles")
let oficinaSydney = document.getElementById("oficina-sydney")
let oficinaTokyo = document.getElementById("oficina-tokyo")
let oficinaViena = document.getElementById("oficina-viena")

let contenedorOficinas = document.getElementById("contenedor-oficinas")

oficinaAmsterdam.addEventListener("click", () => mostrarAmsterdam())
oficinaLosangeles.addEventListener("click", () => mostrarLosAngeles())
oficinaSydney.addEventListener("click", () => mostrarSydney())
oficinaTokyo.addEventListener("click", () => mostrarTokyo())
oficinaViena.addEventListener("click", () => mostrarViena())

const quitarItemListaActive = () => {
    let listaOficinas = document.querySelectorAll("#lista-oficinas li")
    listaOficinas.forEach(item => {
        item.classList.remove("active")
    })
}


const mostrarAmsterdam = () => {
    fetch("locales/amsterdam.html")
    .then((response) => response.text())
    .then((data) => {
        contenedorOficinas.innerHTML = data
        quitarItemListaActive()
        oficinaAmsterdam.classList.add("active")
    })
}
const mostrarLosAngeles = () => {
    fetch("locales/losangeles.html")
    .then((response) => response.text())
    .then((data) => {
        contenedorOficinas.innerHTML = data
        quitarItemListaActive()
        oficinaLosangeles.classList.add("active")
    })
}
const mostrarSydney = () => {
    fetch("locales/sydney.html")
    .then((response) => response.text())
    .then((data) => {
        contenedorOficinas.innerHTML = data
        quitarItemListaActive()
        oficinaSydney.classList.add("active")
    })
}
const mostrarTokyo = () => {
    fetch("locales/tokyo.html")
    .then((response) => response.text())
    .then((data) => {
        contenedorOficinas.innerHTML = data
        quitarItemListaActive()
        oficinaTokyo.classList.add("active")
    })
}
const mostrarViena = () => {
    fetch("locales/viena.html")
    .then((response) => response.text())
    .then((data) => {
        contenedorOficinas.innerHTML = data
        quitarItemListaActive()
        oficinaViena.classList.add("active")
    })
}
mostrarAmsterdam()


fetch(window.rutaServicio + "envios.php")
.then((response) => response.json())
.then((data) => {
    console.log(data)
    let contenidoTabla = "" 
    data.map(item => {
        //console.log(item.nombrecontacto);
        let fila = "<tr>"
        fila += "<td>" + item.idempresaenvio + "</td>"
        fila += "<td>" + item.nombre + "</td>"
        fila += "<td>" + item.telefono + "</td>"
        fila += "<td>" + item.latitud + "</td>"
        fila += "<td>" + item.longitud + "</td>"
        fila += "</tr>"
        contenidoTabla += fila;
    })
    document.getElementById("tbody-envios").innerHTML = contenidoTabla   
})

})()