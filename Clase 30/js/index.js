//Acceder al elemento del HTML con un id. Lo habitual es poner en una variable o en una constante el elemento que va a intervenir en JS.

//Se guardan (variable let o contante const) todos los elementos que van a intervenir en una interacción.


/*
Se llama con un ID
let title = document.getElementById('prueba') 

title.style = 'color:red;'
title.textContent = 'K pacha;'

Se llama con una clase, ID... Igual que en css. SOlo se recibe el primer nodo con esa clase, el resto no
document.querySelector('.clase');


Devuelve una lista de nodos (Node List). A una lista no se le epuede cambiar color y contenido, a un unico nodo si
document.querySelectorAll('.clase');
*/


//let nombre = prompt('Tu nombre')

//Permite cambiar el texto de un elemento.
//title.innerText = `Bienvenido, ${nombre}`
//title.innerHTML = '<i class="ri-cookie-line"></i>'



/*
let title = document.getElementById('pepe')
let parrafo = document.getElementById('juan')

title.style = 'color: blue;'
title.innerText = ''
title.innerHTML = ''

parrafo.classList.add('tucutucu')
parrafo.classList.remove('tucutucu')
*/









let inputColor = document.getElementById('color')
let titlePreview = document.getElementById('title')

function changeColor() {
    if (inputColor.value != ""){
        titlePreview.style.color = inputColor.value
    } else {
        titlePreview.innerText = 'Pero estas bobo o que'
    }
    
}




let chooseColor = document.getElementById('choose-color')
let applyButto = document.getElementById('apply')
let title = document.getElementById('title')

applyButton.addEventListener('click', () => {
    title.style.color = chooseColor.value
})