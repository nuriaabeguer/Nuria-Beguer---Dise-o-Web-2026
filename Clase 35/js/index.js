    console.log('Esto NO es con setTimeout')

setTimeout(() => {
    console.log('Esto es con setTimeout')
}, 2000) // Milisegundos

let contador = 0

setInterval(() => {
    contador++
    console.log(contador)
}, 1000)