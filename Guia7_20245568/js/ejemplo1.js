const newForm = document.getElementById("idNewForm")
const buttonCrear = document.getElementById("idBtnCrear")
const buttonAddElemento = document.getElementById("idBtnAddElemento")
const buttonValidar = document.getElementById("idBtnValidar")
const cmbElemento = document.getElementById("idCmbElemento")
const tituloElemento = document.getElementById("idTituloElemento")
const nombreElemento = document.getElementById("idNombreElemento")
const modal = new bootstrap.Modal(document.getElementById("idModal"))

const vericarTipoElemento = function () {
    let elemento = cmbElemento.value
    if (elemento != "") {
        modal.show()
    } else {
        alert("Debe seleccionar el elemento que se creará")
    }
}

const newSelect = function () {
    let addElemento = document.createElement("select")
    addElemento.setAttribute("id", `id${nombreElemento.value}`)
    addElemento.setAttribute("class", "form-select")

    for (let i = 1; i <= 10; i++) {
        let addOption = document.createElement("option")
        addOption.value = i
        addOption.textContent = `Opción ${i}`
        addElemento.appendChild(addOption)
    }

    let labelElemento = document.createElement("label")
    labelElemento.setAttribute("for", `id${nombreElemento.value}`)
    labelElemento.textContent = tituloElemento.value

    let labelId = document.createElement("span")
    labelId.textContent = `ID de control : ${nombreElemento.value}`

    let divElemento = document.createElement("div")
    divElemento.setAttribute("class", "form-floating")

    divElemento.appendChild(addElemento)
    divElemento.appendChild(labelElemento)

    newForm.appendChild(labelId)
    newForm.appendChild(divElemento)
}

const newRadioCheckbox = function (newElemento) {
    let addElemento = document.createElement("input")
    addElemento.setAttribute("id", `id${nombreElemento.value}`)
    addElemento.setAttribute("type", newElemento)
    addElemento.setAttribute("class", "form-check-input")
    addElemento.setAttribute("name", `name${nombreElemento.value}`)

    let labelElemento = document.createElement("label")
    labelElemento.setAttribute("class", "form-check-label")
    labelElemento.setAttribute("for", `id${nombreElemento.value}`)
    labelElemento.textContent = tituloElemento.value

    let labelId = document.createElement("span")
    labelId.textContent = `ID de control : ${nombreElemento.value}`

    let divElemento = document.createElement("div")
    divElemento.setAttribute("class", "form-check")

    divElemento.appendChild(addElemento)
    divElemento.appendChild(labelElemento)

    newForm.appendChild(labelId)
    newForm.appendChild(divElemento)
}

const newInput = function (newElemento) {
    let addElemento =
        newElemento == "textarea"
            ? document.createElement("textarea")
            : document.createElement("input")

    addElemento.setAttribute("id", `id${nombreElemento.value}`)
    if (newElemento != "textarea") {
        addElemento.setAttribute("type", newElemento)
    }
    addElemento.setAttribute("class", "form-control")
    addElemento.setAttribute("placeholder", tituloElemento.value)

    let labelElemento = document.createElement("label")
    labelElemento.setAttribute("for", `id${nombreElemento.value}`)
    labelElemento.textContent = tituloElemento.value

    let labelId = document.createElement("span")
    labelId.textContent = `ID de control : ${nombreElemento.value}`

    let divElemento = document.createElement("div")
    divElemento.setAttribute("class", "form-floating mb-3")

    divElemento.appendChild(addElemento)
    divElemento.appendChild(labelElemento)

    newForm.appendChild(labelId)
    newForm.appendChild(divElemento)
}

buttonCrear.onclick = () => {
    vericarTipoElemento()
}

buttonAddElemento.onclick = () => {
    if (nombreElemento.value != "" && tituloElemento.value != "") {
        const idControl = `id${nombreElemento.value}`
        const existe = document.getElementById(idControl)
        if (existe) {
            alert("Ya existe un control con ese ID")
            return
        }

        let elemento = cmbElemento.value
        if (elemento == "select") {
            newSelect()
        } else if (elemento == "radio" || elemento == "checkbox") {
            newRadioCheckbox(elemento)
        } else {
            newInput(elemento)
        }
    } else {
        alert("Faltan campos por completar")
    }
}

document.getElementById("idModal").addEventListener("shown.bs.modal", () => {
    tituloElemento.value = ""
    nombreElemento.value = ""
    tituloElemento.focus()
})

const validarControles = function () {
    let elementos = newForm.elements
    let total = elementos.length
    let mensajes = []

    for (let i = 0; i < total; i++) {
        let el = elementos[i]
        let tipo = el.type
        let tag = el.nodeName
        let id = el.id || "(sin ID)"

        if (
            (tipo == "text" ||
                tipo == "number" ||
                tipo == "date" ||
                tipo == "password" ||
                tipo == "email" ||
                tipo == "color" ||
                tag == "TEXTAREA") &&
            el.value == ""
        ) {
            mensajes.push(`El control ${id} está vacío`)
        } else if ((tipo == "radio" || tipo == "checkbox") && !el.checked) {
            mensajes.push(`El control ${id} no tiene opción seleccionada`)
        } else if (tag == "SELECT" && (el.value == "" || el.selectedIndex == 0)) {
            mensajes.push(`El control ${id} no tiene opción seleccionada`)
        }
    }

    if (mensajes.length == 0) {
        alert("Todos los controles están completos")
    } else {
        alert(mensajes.join("\n"))
    }
}

buttonValidar.onclick = () => {
    if (newForm.elements.length == 0) {
        alert("Aún no se han agregado controles")
    } else {
        validarControles()
    }
}