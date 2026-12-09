




// Seleccionamos el elemento HTML con id "gloton" y lo guardamos en una constante
// Seleccionamos el elemento HTML con id "points" y lo guardamos en una constante
// Seleccionamos el botón para subir de nivel y lo guardamos en una constante

// Ocultamos el botón de subir nivel al cargar la página

// Creamos una variable para llevar el conteo de puntos, empezando en 0
// Creamos una variable para llevar el conteo del nivel, empezando en 1

// Creamos una función llamada "alimentar" que se ejecutará cuando hagamos click en el botón
    // Verificamos si los puntos son menores a 10
        // Incrementamos los puntos en 1     
        // Actualizamos el texto visible en el elemento "points" con el nuevo valor de puntos        
        // Mantenemos oculto el botón de subir nivel mientras se alimenta
    // Si los puntos ya son 10 o más, ejecutamos este código
        // Removemos la clase que muestra la cara triste        
        // Añadimos la clase que muestra la cara feliz        
        // Mostramos el botón para subir de nivel

// Creamos una función llamada "subirNivel" que se ejecutará cuando se haga clic en el botón
    // Incrementamos el nivel en 1 (sumamos 1 al valor actual)    
    // Actualizamos el texto visible en el elemento "points" con el valor actual de puntos    
    // Aumentamos el tamaño de la fuente del elemento "gloton" según los puntos acumulados    
    // Ocultamos nuevamente el botón de subir nivel


const GLOTON = document.getElementById('gloton')
const POINTS = document.getElementById('points')
const SUBIR_NIVEL = document.getElementById('btn-subir-nivel')


SUBIR_NIVEL.style.display = 'none'


let count = 0
let level = 1


function alimentar () {
    if (count < 10) {
        count++
        POINTS.innerText = count
        SUBIR_NIVEL.style.display = 'none'
    } else {
        GLOTON.classList.remove('ri-emotion-unhappy-fill')
        GLOTON.classList.add('ri-emotion-fill')
        SUBIR_NIVEL.style.display = 'flex'
    }
}



function subirNivel() {
    level++
    POINTS.innerText = count
    GLOTON.style.fontSize = `${(3+count)}rem`
    SUBIR_NIVEL.style.display = 'none'
}