fetch("https://pokeapi.co/api/v2/pokemon/squirtle")
    // convert to JSON object
    .then((response) => response.json())
    // handle parsed JSON data
    .then((result) => {
        // store fetched data in items array
        let items = result;
        // log stored data to console
        console.log(items.name, items.weight, items.abilities[0].ability.name);
})
// handle any errors that occur during fetch
.catch((error) => {
    // log error to console
    console.log(error);
});