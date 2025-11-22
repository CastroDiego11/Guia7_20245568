const formulario = document.getElementById("frmRegistro")
const button = document.getElementById("btnRegistro")
const modal = new bootstrap.Modal(document.getElementById("idModal"))
const bodyModal = document.getElementById("idBodyModal")

const validarFormulario = function () {
    const nombre = document.getElementById("idNombre").value.trim()
    const apellido = document.getElementById("idApellido").value.trim()
    const fecha = document.getElementById("idFecha").value
    const correo = document.getElementById("idCorreo").value.trim()
    const pass = document.getElementById("idPass").value
    const pass2 = document.getElementById("idPass2").value
    const carrera = document.getElementById("idCarrera").value
    const pais = document.getElementById("idPais").value
    const interesesChecks = document.querySelectorAll(".chkInteres")

    let errores = []

    if (nombre == "" || apellido == "" || fecha == "" || correo == "" || pass == "" || pass2 == "") {
        errores.push("Todos los campos son obligatorios")
    }

    if (fecha != "") {
        const fechaNac = new Date(fecha)
        const hoy = new Date()
        hoy.setHours(0, 0, 0, 0)
        if (fechaNac > hoy) {
            errores.push("La fecha de nacimiento no puede ser mayor a la fecha actual")
        }
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (correo != "" && !regexCorreo.test(correo)) {
        errores.push("El correo electrónico no es válido")
    }

    if (pass != "" && pass2 != "" && pass !== pass2) {
        errores.push("Las contraseñas no coinciden")
    }

    let interesesSeleccionados = []
    for (let i = 0; i < interesesChecks.length; i++) {
        if (interesesChecks[i].checked) {
            const label = interesesChecks[i].nextElementSibling
            interesesSeleccionados.push(label.textContent)
        }
    }
    if (interesesSeleccionados.length == 0) {
        errores.push("Debe seleccionar al menos un interés")
    }

    if (carrera == "") {
        errores.push("Debe seleccionar una carrera")
    }

    if (pais == "") {
        errores.push("Debe seleccionar un país de origen")
    }

    if (errores.length > 0) {
        alert(errores.join("\n"))
        return
    }

    mostrarTabla({
        nombreCompleto: nombre + " " + apellido,
        fechaNacimiento: fecha,
        correo: correo,
        carrera: carrera,
        pais: pais,
        intereses: interesesSeleccionados
    })
}

const mostrarTabla = function (datos) {
    while (bodyModal.firstChild) {
        bodyModal.removeChild(bodyModal.firstChild)
    }

    const tabla = document.createElement("table")
    tabla.className = "table table-bordered"

    const tbody = document.createElement("tbody")

    const agregarFila = (titulo, valor) => {
        const tr = document.createElement("tr")
        const th = document.createElement("th")
        const td = document.createElement("td")
        th.textContent = titulo
        td.textContent = valor
        tr.appendChild(th)
        tr.appendChild(td)
        tbody.appendChild(tr)
    }

    agregarFila("Nombre completo", datos.nombreCompleto)
    agregarFila("Fecha de nacimiento", datos.fechaNacimiento)
    agregarFila("Correo electrónico", datos.correo)
    agregarFila("Carrera", datos.carrera)
    agregarFila("País", datos.pais)
    agregarFila("Intereses", datos.intereses.join(", "))

    tabla.appendChild(tbody)
    bodyModal.appendChild(tabla)
    modal.show()
}

button.onclick = () => {
    validarFormulario()
}