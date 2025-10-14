// -------------------------------------
//          funciones globales
// -------------------------------------

function cargarPlantilla(id) {
    const main = document.querySelector('main')

    if(!id) id = 'inicio'


    const url = 'plantillas/' + id + '.html'

    const startFn = { 
        'inicio': startInicio,
        'alta': startAlta, 
        'carrito': startCarrito, 
        'contacto': startContacto, 
        'nosotros': startNosotros, 
        'otros': startOtra 
    }

    const xhr = new XMLHttpRequest()
    xhr.open('get', url)
    xhr.addEventListener('load', () => {
        if(xhr.status == 200) {
            const plantilla = xhr.response
            main.innerHTML = plantilla

            startFn[id]()
        }
    })
    xhr.send()
}


function cargarPlantillas() {
    const id = location.hash.slice(1)
    cargarPlantilla(id)

    const links = document.querySelectorAll('#headernav a')

    links.forEach( link => {

        link.addEventListener('click', e => {
            e.preventDefault()

            const id = link.id

            location.hash = id
        })
    })    

    window.addEventListener('hashchange', () => {
        const id = location.hash.slice(1)
        cargarPlantilla(id)
    })
}

function start() {
    console.warn(document.querySelector('title').textContent)
    cargarPlantillas()
}



// -------------------------------------
//          punto de entrada
// -------------------------------------
window.onload = start
