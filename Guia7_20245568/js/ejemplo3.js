const primerColorFondo = function (event) {
    document.body.style.backgroundColor = event.target.value
}

const cambiarColorFondo = function (color) {
    document.body.style.backgroundColor = color
}

const primerColorTitulos = function (event) {
    let colorSeleccionado = event.target.value
    const titulos = document.querySelectorAll("h1")
    for (let index = 0; index < titulos.length; index++) {
        titulos[index].style.color = colorSeleccionado
    }
}

const cambiarColorTitulos = function (colorSeleccionado) {
    const titulos = document.querySelectorAll("h1")
    for (let index = 0; index < titulos.length; index++) {
        titulos[index].style.color = colorSeleccionado
    }
}

const primerColorParrafos = function (event) {
    let colorSeleccionado = event.target.value
    const parrafos = document.querySelectorAll("p")
    for (let index = 0; index < parrafos.length; index++) {
        parrafos[index].style.color = colorSeleccionado
    }
}

const cambiarColorParrafos = function (colorSeleccionado) {
    const parrafos = document.querySelectorAll("p")
    for (let index = 0; index < parrafos.length; index++) {
        parrafos[index].style.color = colorSeleccionado
    }
}

let contadorAumentar = 1
const aumentarLetra = function () {
    contadorAumentar += 0.005
    document.body.style.fontSize = `${contadorAumentar}em`
    const parrafos = document.querySelectorAll("p")
    for (let index = 0; index < parrafos.length; index++) {
        parrafos[index].style.fontSize = `${contadorAumentar}em`
    }
    const titulos = document.querySelectorAll("h1")
    for (let index = 0; index < titulos.length; index++) {
        titulos[index].style.fontSize = `${contadorAumentar}em`
    }
}

let contadorDisminuir = 1
const disminuirLetra = function () {
    contadorDisminuir -= 0.005
    document.body.style.fontSize = `${contadorDisminuir}em`
    const parrafos = document.querySelectorAll("p")
    for (let index = 0; index < parrafos.length; index++) {
        parrafos[index].style.fontSize = `${contadorDisminuir}em`
    }
    const titulos = document.querySelectorAll("h1")
    for (let index = 0; index < titulos.length; index++) {
        titulos[index].style.fontSize = `${contadorDisminuir}em`
    }
}

const startDOM = () => {
    const botonFondo = document.getElementById("idFondo")
    botonFondo.value = "#ffffff"
    botonFondo.addEventListener("input", primerColorFondo, false)
    botonFondo.addEventListener("change", cambiarColorFondo, false)
    botonFondo.select()

    const botonTitulos = document.getElementById("idTitulos")
    botonTitulos.value = "#000000"
    botonTitulos.addEventListener("input", primerColorTitulos, false)
    botonTitulos.addEventListener("change", cambiarColorTitulos, false)
    botonTitulos.select()

    const botonParrafos = document.getElementById("idParrafos")
    botonParrafos.value = "#000000"
    botonParrafos.addEventListener("input", primerColorParrafos, false)
    botonParrafos.addEventListener("change", cambiarColorParrafos, false)
    botonParrafos.select()

    const botonAumentar = document.getElementById("idBtnAumentar")
    const botonDisminuir = document.getElementById("idBtnDisminuir")

    botonAumentar.addEventListener("click", aumentarLetra, false)
    botonDisminuir.addEventListener("click", disminuirLetra, false)
}

startDOM()