
fetch("https://swapi.info/api/people")
.then(response => response.json())
.then(data => {
    console.log(data[4].name)
    console.log(data[10].name)
})
.catch((error) => console.error(error))










let characterContainer = document.getElementById('characters-grid')

fetch("https://hp-api.onrender.com/api/characters")
.then(response => response.json())
.then(data => {
        data.forEach(character => {
        let newCharacter = document.createElement('li')
        newCharacter.classList.add('characters-grid__character')
        newCharacter.innerHTML = `
            <img src="${character.image}">
            <h3>${character.name}</h3>
            <span>${character.house}</span>
        `
        characterContainer.appendChild(newCharacter)
    })
})
.catch((error) => console.error(error))
