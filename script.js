const contenedor = document.getElementById("contenedor");

function CrearCard(nombre,descripcion, imagen) {
    const Card = document.createElement("div");
    Card.classList.add("card");

    Card.innerHTML =` 
    <img src="${imagen || 'https://via.placeholder.com/250'}">

    <h3>${nombre}</h3>

    <p>${descripcion}</p>
    `;

contenedor.appendChild(Card);
}

document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();
    
    const nombre = document.getElementById("nombre").value.toLowerCase().trim();

    const numero =document.getElementById("numero").value;

    let busqueda = nombre || numero;

    if (!busqueda) {
        alert("Escribe el nombre o el numero de pokedex");
        return;
    }

    fetch(`https://pokeapi.co/api/v2/pokemon/${busqueda}`)
.then(res => {
    if (!res.ok) throw new Error("No encontrado");
    return res.json(); 
})
.then(data =>{ 

     CrearCard( 
        '#' + data.id + " - " + data.name,
        "Tipo: " + data.types.map(t => t.type.name).join(", "),
        data.sprites.front_default
     );
})
.catch(() => {
    alert("el pokemon buscado no ha sido encontrado")
});
this.reset()
});


function ApiGo() {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=1020")
    .then(res => res.json())
    .then(data => {

    data.results.forEach(pokemon => {
        fetch(pokemon.url)
            .then(res => res.json())
            .then(pokeData => {
                CrearCard(
            pokeData.name,
            "Tipo: " + pokeData.types.map(t => t.type.name).join(", "),
           pokeData.sprites.front_default
           );
        });
    });
})
.catch(error => console.log(error));
}