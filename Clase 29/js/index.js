/*
COMPARACIÓN
    ==
    === -> Estrictamete igual
    !=
    !==
    >
    <
    >=
    <=

    CONCATENAR COMPARACIONES
    &&
    ||
*/


/* FUNCIONES 
Bloque de codigo que se va a ejecutar en un momento concreto.

function nombreFuncion() {}


Primero se declara, luego se dice cuando tiene que ejecutar esa declaración.

Cuando creas la funcion la declaras, cuando la llamas la invocas.
*/


/** FUNCION SIMPLE **/

let pepito //Esta variable tiene un scope (rango) global porque esta fuera de todo, esta suelta en el js, por lo que se puede usar e cualquier parte del codigo.


function saludar(nombre, edad, cosa) {
    pepito = 5
    console.log('Hola, ' + nombre);

    let juanito = 7 //Una variable dentro de una funcion solo se puede usar dentro de la funcion en la que esta. Lo mismo ocurre con nombre, edad y cosa.

    /*
    Los scope pueden ser:
    Global - Local - De bloque
    */
}

saludar('Pedro', 30, true)
saludar('Nuria')


/*
- Funciones nombradas
    function nombreFuncion() {}

- Funciones anonimas -> No se les pone nombre porque se meten dentro de una variable:
    const nombreFunction = function() {}

- Funciones arrow -> Forma más limpia de escribir funciones. Son las más flexibles, pueden estar dentro de cualquier parte. Poniendo los parentesis ya el navegador detecta que estoy escribiendo una funcion.
    const nombreFunction = () => {}

- Funciones generadoras

- Funciones IIFE -> Funciones que se autoejecutan. Una vez se ejecuta se rompe, deja de existir, no se puede volver a ejecutar. Va toda metida entre parentesis y al final del todo se ponen los parentesis de ejecucion.
    (function() {})()
*/


let nombre = prompt('Tu nombre')
let edad = prompt('Tu edad')

/* OPCIÓN 1
function nombrada(n, e) {
    console.log(`Tu nombre es ${n}, y tienes ${e} años.`)

    if (nombre == 'Pedro') {
        console.log('Profesor')
    } else if (nombre == 'Nuria') {
        console.log('Alumno Estrella')
    } else {
        console.log('Alumno')
    }
}
*/

/* OPCIÓN MÁS LIMPIA */

function nombrada(n, e) {
    let mensaje
    if (nombre == 'Pedro' || nombre == 'pedro' || nombre == 'PEDRO') {
        mensaje = 'Eres el profesor'
    } else if (nombre == 'Nuria' || nombre == 'nuria' || nombre == 'NURIA') {
        mensaje = 'Eres el Alumno Estrella'
    } else {
        mensaje = 'Eres el alumno'
    }

    console.log(`Tu nombre es ${n}, y tienes ${e} años. ${mensaje}`)
}

nombrada(nombre, edad)


/* FUNCIÓ ARROW */

let saludar = () => {console.log('Hola' + nombre)}

document.addEventListener('click', () => {})


// Cuando haga algo con el ratón el HTML va a escucharlo y hacer algo en consecuencia.
// Se gebera la funcion directamente dentro de la variable.
/* 
Se gebera la funcion directamente dentro de la variable.
let saludar = () => {console.log('Hola' + nombre)}

Si no tego parametros o tengo mas de 1 parametro tiene que llevar () si o si. 
let saludar => {console.log('Hola' + nombre)}

Si solo es un parametro no es necesario poner parentesis. Si solo se genera una linea de codigo tampoco es ecesario poner llaves.
let saludar => console.log('Hola' + nombre)
*/