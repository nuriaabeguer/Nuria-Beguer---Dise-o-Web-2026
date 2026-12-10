
// OBJETO
let alumno = {
    nombre: 'Juanito',
    edad: 30,
    saludar: (persona) => {
        console.log(`Hola, ${persona}. me llamo ${this.nombre} y tengo ${alumno.edad} años.`)
    }
    //Se puede poner en una sola linea:
    //saludar: persona => console.log(`Hola, ${persona}. me llamo ${this.nombre} y tengo ${alumno.edad} años.`) 
}

//this.nombre -> Dentro del propio objeto alumno
//alumno.edad -> Dentro del objeto alumno

alumno.saludar('Pedro')



// ARRAY
let carrito = [
    {nombre: 'Zapatillas', precio: 50, cantidad: 2},
    {nombre: 'Fregona', precio: 20, cantidad: 5},
    {nombre: 'Casco', precio: 80, cantidad: 10}
]

console.log(carrito[0].nombre)

let count = 0
console.log(carrito[count].nombre)

document.getElementById('siguiente-producto').addEventListener('click', () => {
    count++
    console.log(carrito[count].nombre)
})



// OBJETO DATE
let fecha = new Date()

console.log(`${fecha.getHours()}:${fecha.getMinutes()}`)



// RegExp
let patron = /@/ //Buscar un arroba
console.log(patron.test('pedroreyes@profesorado.cei.es')) //true

