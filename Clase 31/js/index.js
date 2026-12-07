//DOM
/*
let miObjeto = document.getElementById('')
document.querySelector()
miObjeto.style = ''
miObjeto.classList.add('')
*/

// BOM
//window


let miBoton = document.getElementById('mi-boton')

//Escucha de evento -> Al hacer clic en mi-boton, el fondo se hara rojo. La e da informacion sobre ese evento.
miBoton.addEventListener('click', (e) => {
    miBoton.style.backgroundColor = 'red'
    console.log(e)
})





let chooseColor = document.getElementById('choose-color')
let applyButton = document.getElementById('apply')
let title = document.getElementById('title')

applyButton.addEventListener('click', (e) => {
    e.preventDefault() /* Previene la accion por defecto que haria ese elemento*/
    title.style.color = chooseColor.value
})