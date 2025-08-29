const listaPokemon = document.querySelector("#listaPokemon");
let URL = "https://pokeapi.co/api/v2/pokemon/";
let offset = 1;
const limit = 6;
let indiceActual = 0;

// Función para cargar los Pokémon por lotes
function cargarPokemones() {
    for (let i = offset; i < offset + limit; i++) {
        fetch(URL + i)
            .then(response => response.json())
            .then(data => mostrarPokemonEnLista(data));
    }
    offset += limit;
}

// Mostrar cada pokémon en la lista general
function mostrarPokemonEnLista(poke) {
    let tipos = poke.types.map(type => `<p class="${type.type.name} tipo">${type.type.name}</p>`).join('');

    const div = document.createElement("div");
    div.classList.add("pokemon");
    div.innerHTML = `
        <p class="pokemon-id-back">#${poke.id}</p>
        <div class="pokemon-imagen">
            <img src="${poke.sprites.other["official-artwork"].front_default}" alt="${poke.name}">
        </div>
        <div class="pokemon-info">
            <div class="nombre-contenedor">
                <p class="pokemon-id">#${poke.id}</p>
                <h2 class="pokemon-nombre">${poke.name}</h2>
            </div>
            <div class="pokemon-tipos">${tipos}</div>
            <div class="pokemon-stats">
                <p class="stat">${poke.height}M</p>
                <p class="stat">${poke.weight}Kg</p>
            </div>
        </div>
    `;
    listaPokemon.append(div);
}

// Botón para cargar más Pokémon
const btnCargarMas = document.createElement("button");
btnCargarMas.textContent = "Cargar más";
btnCargarMas.classList.add("btn-cargar-mas");
btnCargarMas.onclick = cargarPokemones;
document.getElementById("btnCargar").addEventListener("click", cargarPokemones);

// Cargar los primeros 10 Pokémon al inicio
cargarPokemones();

// =============================
// Buscar un solo pokémon (sin cambios)
function buscarPokemon(numero) {
    const inputId = `pokemonInput${numero}`;
    const pokemonName = document.getElementById(inputId).value.trim().toLowerCase();
    const urlapi = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;

    fetch(urlapi)
        .then(response => {
            if (!response.ok) throw new Error("No encontrado");
            return response.json();
        })
        .then(data => mostrarPokemonBuscado(data, numero))
        .catch(() => mostrarError(numero));
}

function mostrarPokemonBuscado(pokemon, numero) {
    const infoDivId = `pokemonInfo${numero}`;
    const infoDiv = document.getElementById(infoDivId);

    let tipos = pokemon.types.map(type => `<p class="${type.type.name} tipo">${type.type.name}</p>`).join('');

    infoDiv.innerHTML = `
        <div class="pokemon">
            <p class="pokemon-id-back">#${pokemon.id}</p>
            <div class="pokemon-imagen">
                <img src="${pokemon.sprites.other["official-artwork"].front_default}" alt="${pokemon.name}">
            </div>
            <div class="pokemon-info">
                <div class="nombre-contenedor">
                    <p class="pokemon-id">#${pokemon.id}</p>
                    <h2 class="pokemon-nombre">${pokemon.name}</h2>
                </div>
                <div class="pokemon-tipos">${tipos}</div>
                <div class="pokemon-stats">
  <div class="stat-bar">
    <span>HP</span>
    <div class="bar"><div class="fill" style="width:${pokemon.stats[0].base_stat / 2}%"></div></div>
  </div>
  <div class="stat-bar">
    <span>Attack</span>
    <div class="bar"><div class="fill" style="width:${pokemon.stats[1].base_stat / 2}%"></div></div>
  </div>
  <div class="stat-bar">
    <span>Defense</span>
    <div class="bar"><div class="fill" style="width:${pokemon.stats[2].base_stat / 2}%"></div></div>
  </div>
</div>
            </div>
        </div>
    `;
}

function mostrarImagen(index) {
    const imagenes = document.querySelectorAll('.carrusel-img');
    if (index >= imagenes.length) {
        indiceActual = 0;
    } else if (index < 0) {
        indiceActual = imagenes.length - 1;
    } else {
        indiceActual = index;
    }

    imagenes.forEach((img, i) => {
        img.classList.toggle('active', i === indiceActual);
    });
}

function cambiarImagen(valor) {
    mostrarImagen(indiceActual + valor);
}

// Cambiar automáticamente cada 5 segundos (opcional)
setInterval(() => {
    cambiarImagen(1);
}, 5000);

function mostrarError(numero) {
    const infoDiv = document.getElementById(`pokemonInfo${numero}`);
    infoDiv.innerHTML = `<p style="color:red;">Pokémon no encontrado. Verifica el nombre o número.</p>`;
}