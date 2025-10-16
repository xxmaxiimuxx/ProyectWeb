document.addEventListener("DOMContentLoaded", function() {
    const personajesContainer = document.getElementById("personajes");

    fetch("https://rickandmortyapi.com/api/character")
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const personajes = data.results;
            personajes.forEach(personaje => {
                const personajeCard = document.createElement("div");
                personajeCard.classList.add("personaje-card");

                personajeCard.innerHTML = `
                    <h2 class="personaje-nombre">${personaje.name}</h2>
                    <div class="personaje-imagen">
                        <img src="${personaje.image}">
                    <h2 class="personaje-especie">${personaje.species}</h2>    
                    </div>
                `;

                personajesContainer.appendChild(personajeCard);
            });
        })
        .catch(error => {
            console.log("Error:", error);
            personajesContainer.innerHTML = "Error: No se pueden mostrar los personajes.";
        });
});
