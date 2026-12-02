

/********** VARIABLES ***********/

/* 
Palabra donde se almacena un valor 

Hay 2 tipos: let y const

Una variable es un cajon.

let -> Permite crear una variable, crear ese cajón

keyword + identificador + operador (=) + "valor"
let nombre = "Pedro"

= -> Operador de asignación: le asigna un valor a esa variable

La variable se declara una unica vez, no puedo declarar la variable con ek mismo nombre 2 veces. Luego si quiero editar el valor de esa variable, lo escribo sin el let.
let nombre = "Pedro"
nombre = "Alejandro"
*/


/********** let ***********/

/*
Las variabeles con let se escriben con -> camelCase: la primera palabra va en minuscula y la siguiente va la primera letra en mayúscula
ej: pedroEsElProfe
*/

let edad = 30 
console.log(edad)

edad = 31
console.log(edad)


/********** const ***********/

/* No se puede volver a cambiar el valor, a diferencia de let. Sirve sobretodo para evitar errores */

/*
Las variabeles con const se escriben con -> Upper snake case: las palabras se separan con _
ej: PEDRO_ES_EL_PROFE
*/

const NOMBRE = 'Pedro'


/********** var ***********/
/* Funciona igual que let, pero tiene errores en algunos aspectos, por eso esta en desuso

var edad = 56
edad = 57

*/


/********** DIFERENCIAS let - const ***********/

/* Se puede crear un let sin valor, pero no se puede crear un const sin valor */

let apellido /* No necesito declararlo, puede ser una variable vacía */



/********** DATOS PRIMITIVOS ***********/

/*
- String -> Cadena de texto. Requiere comillas simples '' , dobles "" . Con tilde oberta `` es un string diferente y más versatil -> TEMPLATE STRING
- Number -> Un número. No requiere comillas. Permite hacer matemáticas.
- Boolean -> True / False. No requiere comillas.

- Undefined -> La propia consola lo da como valor, es una respuesta para valores que no estan definidos.
- Null -> Para que una variable no quede vacia
- NaN -> Cuando se itenta usar algo que no es un numero como si fuera un numero. Es un dato de error 
*/


const NOMBRES = 'Daniel'

let string = 'Hola, ' + NOMBRES /* En un string se puede sumar strings
console.log(string) */

let number = 29 + 3
console.log(number + 5)

let boolean = true + 1 /* true es 1, false es*/
console.log(boolean)


/********** TEMPLATE STRING ***********/

let age = 23
const NAME = 'Pedro'

console.log(`Hola, me llamo ${NAME}, y tengo ${age} años.`) 

console.log(age)



/********** OPERADORES ***********/

/*
    +
    -
    *
    /
    %
    ++ -> Operador de incremento
    --
    = -> Operador de asignación
    +=
    -=
*/


age++
console.log(age)

age++
console.log(age)

age++
console.log(age)

age--
console.log(age)

age+=5
console.log(age)

age-=5
console.log(age)

age*=5
console.log(age)

age/=5
console.log(age)




/********** OPERADORES DE COMPARACIÓN ***********/

/* Siempre van a devolver TRUE o FALSE */

/*
Hay 2 maneras de compromar:
- Igual -> 5 == "5" //true -> es igual
- Estrictamente iguales -> 5 === "5" //false -> no es estrictamente igual

Para preguntar en negativo (como el ≠):
5 != "5" //false -> es igual
5 !== "7" //true -> no es estrictamente igual

Mayor que -> 5 > 7 // false
Menor que -> 5 < 7 // true

Mayor o igual que -> 5 <= 5 //true
Menor o igual que -> 5 >= 5 //true
 */

