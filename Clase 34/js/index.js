

/* 

EJEMPLO 1

const alumnos = [
    {nombre: 'Pepe', faltas: 2},
    {nombre: 'Juan', faltas: 1},
    {nombre: 'María', faltas: 26}
]

let alumnosFilter = alumnos.filter((alumno) => {return alumno.faltas < 3}) // Guarda la array de alumnos filtrada
let studentsList = document.getElementById('students-list')
let filterButton = document.getElementById('filter') 


window.addEventListener('load', () => {
    alumnos.forEach((alumno) => {
        let alumnoLi = document.createElement('li')
        alumnoLi.innerHTML = `
            <h3>${alumno.nombre}</h3>
            <span>Faltas: ${alumno.faltas}</span>
        `
        studentsList.appendChild(alumnoLi)
    })
})

filterButton.addEventListener('click', () => {
    studentsList.innerHTML = '' //Quita los elemento que hay dentro

    alumnosFilter.forEach((alumno) => {
        let alumnoLi = document.createElement('li')
        alumnoLi.innerHTML = `
            <h3>${alumno.nombre}</h3>
            <span>Faltas: ${alumno.faltas}</span>
        `
        studentsList.appendChild(alumnoLi)
    })
})
*/




/* EJEMPLO 2 */

let imageInput = document.getElementById('image-url')
let uploadButton = document.getElementById('upload')
let galleryGrid = document.getElementById('gallery-grid')

//let gallery = [] // Array vacia, para ue detecte que es unn array y poder usar los metodos del array, como push. 

//let gallery = JSON.parse(localStorage.getItem('saved-gallery')) ? JSON.parse(localStorage.getItem('saved-gallery')) : [] //Es un if corto
let gallery = JSON.parse(localStorage.getItem('saved-gallery')) || [] //Es un if todavia más corto
createGallery() 

uploadButton.addEventListener('click', (e) => {
    e.preventDefault()
    if (imageInput.value != '') {
        gallery.push(imageInput.value)
        localStorage.setItem('saved-gallery', JSON.stringify(gallery))
        createGallery()
    } else {
        alert('Eres bobo o que?')
    }
})

function createGallery() {
    galleryGrid.innerHTML = ''
    gallery.forEach((image) => {
        let newImage = document.createElement('li')
        newImage.classList.add('gallery-grid__image')
        newImage.innerHTML = `<img src="${image}">`
        galleryGrid.appendChild(newImage)
    })
}


