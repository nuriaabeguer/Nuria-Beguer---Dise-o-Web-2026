



Math.E //Devuelve el numero Euler
Math.PI //Numero PI
Math.SQRT2 //Raiz cuadrada de 2 

Math.round() //Redondear
Math.round(10.8) //Devuelve 11

Math.floor()

Math.random() //Devuelve un numero aleatorio entre 0 - 1


let array = [
    ':)',
    ':(',
    ':3',
    'XD',
    ':D'
]

let randomIcon = Math.round(Math.random() * array.length)
console.log(array[randomIcon < 5 ? randomIcon : 4])  //Si el valor de randomIcon es 5 que muetsre 4


console.log(Math.round(Math.random() * 22))





