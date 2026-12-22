
const pokemonCache = new Map();



/**
 * Fetch pokemon information from PokeAPI
 * @param { number } id 
 * @return { Object }
 */
export const getPokemonById = async( id ) => {

    if (pokemonCache.has(id)) {
        console.log('Servido de cache')
        return pokemonCache.get(id)
    }
    
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, )
    const data = await response.json();
    
    const pokemonData = {
        id: data.id,
        name: data.name,
        image:data.sprites.front_default
    }
    
    pokemonCache.set(id, pokemonData);
    
    return pokemonData;
    // console.log( id );
    // fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, )
    // .then( response => {
    //     // throw new Error('Pokemon no existe')
    //     return response.json();
    // })
    // .then( data => {
    //     console.log( {data} );
    // })
    // .catch( error => {
    //     console.error(error);
    // })

    return {}
}