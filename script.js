const boton = document.getElementById("boton")
const modal = document.getElementById("modal");
const cerrarModal = document.getElementById("cerrarModal")

boton.addEventListener("click", function() {
    const nombre = document.getElementById("buscador").value.toLowerCase();
buscarPokemon(nombre);
});

cerrarModal.addEventListener("click", () =>{
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    modal.style.display = "none";
})

function buscarPokemon(nombre){
fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
.then(res =>{
    if (!res.ok) throw new Error("Pokémon no encontrado");
    return res.json();
})
.then(data => mostrarPokemon(data))
.catch(error => {
    document.getElementById("pokeinfo").innerHTML = `<p>${error.message}<p>`
});
}

function mostrarPokemon(pokemon){
    const html = `<h2>${pokemon.name.toUpperCase()} (#${pokemon.id})</h2>
    <img src="${pokemon.sprites.front_default}" alt="${pokemon.date}">
    <img src="${pokemon.sprites.back_default}" alt="${pokemon.date}">
    <p></p>
    <p><b>Altura:</b> ${pokemon.height}</p>
    <p><b>Peso:</b> ${pokemon.weight / 10} kg</p>
    <p><b>Tipo:</b> ${pokemon.types.map(t => tiposEnEspanol[t.type.name]).join(", ")}</p>
    <p><b>HP:</b> ${pokemon.stats[0].base_stat}</p>
    <p><b>Ataque:</b> ${pokemon.stats[1].base_stat}</p>
    <p><b>Defensa:</b> ${pokemon.stats[2].base_stat}</p>
    

    

    

    



    `;


document.getElementById("pokeinfo").innerHTML = html;
modal.style.display = "block";
}


const tiposEnEspanol = {
  normal: "Normal",
  fire: "Fuego",
  water: "Agua",
  grass: "Planta",
  electric: "Eléctrico",
  ice: "Hielo",
  fighting: "Lucha",
  poison: "Veneno",
  ground: "Tierra",
  flying: "Volador",
  psychic: "Psíquico",
  bug: "Bicho",
  rock: "Roca",
  ghost: "Fantasma",
  dragon: "Dragón",
  dark: "Siniestro",
  steel: "Acero",
  fairy: "Hada"
};


