/*
    ==
    ===
    !=
    !==
    >
    <
    >=
    <=
*/

/*
if -> Compara algo y si ese algo lleva a true, se activa el codigo.
else -> Cuando ese if es false, se produce else
*/

let calification = 8

if (calification >= 5) {
    console.log('Aprobado')
} else {
    console.log('Suspendido')
}


/* Niño bueno ya es un booleano, no hace falta comparar. */

let niñoBueno = true

if (!niñoBueno){
    console.log('Santa Claus is comming')
} else {
    console.log('Nasty List')
}


/*********** OPERADORES LÓGICOS ***********/

/*
- AND -> Para identificar si 2 o más valores son true.
    a&&b = true

- OR -> Detectar si al menos 1 de los valores es true.
    a||b = true

- NOT -> Que ninguno de los valores sea true. Invertir el if
    !a = false
*/

const MAYORIA_EDAD = 18

let edad = prompt()
let carnet = true

if (edad >= 18 && carnet) {
    console.log('Puede conducir')
}



if (edad < 18 ) {
    console.log('Bebe')
} else if (edad >= 18 && edad < 80) {
    console.log('Joven') 
} else {
    console.log('Prehistórico')
}

window.alert('Alerta')