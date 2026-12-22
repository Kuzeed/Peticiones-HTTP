import { getPokemonById } from "./actions/get-pokemon-by-id.action"


/**
 * 
 * @param {HTMLDivElement} element 
 */
export const PokemonApp = async( element ) => {

    let pokemonId = 1;

    document.title = "Pokemon App"
    const titleElement = document.querySelector('#app-title');

    titleElement && (titleElement.innerHTML = 'Pokemon App');

    const loadingParagraph = document.createElement('p');
    const pokemonImage = document.createElement('img');
    const nextBtn = document.createElement('button');
    const prevBtn = document.createElement('button');



    //! Config
    loadingParagraph.textContent = 'Loading...';
    nextBtn.textContent = 'Next'
    prevBtn.textContent = 'Prev'

    element.appendChild( loadingParagraph );
    element.appendChild( pokemonImage );
    element.appendChild( nextBtn );
    element.appendChild( prevBtn );


    // Listeners of the buttons
    nextBtn.addEventListener('click', async () => {
        loadingParagraph.textContent = 'Loading next Pokemon...';
        pokemonId++;
        renderPokemon( await getPokemonById( pokemonId ));
    })
    prevBtn.addEventListener('click', async () => {
        if (pokemonId > 1) {
            pokemonId--;
            renderPokemon( await getPokemonById( pokemonId ));
        }
        else {
            return loadingParagraph.textContent = "No more pokemons..."
        }
    })
    // Render the pokemon
    const renderPokemon = ( pokemon ) => {
        pokemonImage.src = pokemon.image;
        loadingParagraph.textContent = `Pokemon #${pokemon.id} ${pokemon.name}`;
    }

    // make the initial request
    renderPokemon( await getPokemonById( pokemonId ));
}