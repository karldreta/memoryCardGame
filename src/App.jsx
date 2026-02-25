import { useState, useEffect } from 'react'
import './assets/board.css'
import './assets/card.css'
import pokedex from "./utils/data.js";

function App() {

  return (
    <>
     <h1>Test your memory</h1>
     <div className="board">
      <Card pokemonName="Charizard"/>
      <Card pokemonName="Pikachu"/>
      <Card pokemonName="Arceus"/>
      <Card pokemonName="Yveltal"/>
      <Card pokemonName="Meowscarada"/>
      <Card pokemonName="Hoopa"/>
      <Card pokemonName="Manaphy"/>
      <Card pokemonName="Pachirisu"/>
      <Card pokemonName="Spheal"/>
      <Card pokemonName="Piplup"/>
      <Card pokemonName="Jigglypuff"/>
      <Card pokemonName="Togepi"/>
      <Card pokemonName="Gible"/>
      <Card pokemonName="Wooper"/>
      <Card pokemonName="Mew"/>
      <Card pokemonName="Eevee"/>
      <Card pokemonName="Tepig"/>
     </div>
    </>
  )
}


function Card({pokemonName}) {
  const [pokemonImage, setPokemonImage] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}/`);
      
      const data = await response.json()
      // console.log(data);
      
      const imageURL = data.sprites.front_default;
      setPokemonImage(imageURL)
    };
      fetchData();
  }, [pokemonName]);

  return (
    <>
      <div className="card">
        <img src={pokemonImage} alt={pokemonName} />
        <p>{pokemonName}</p>
      </div>
    </>
  )
}

export default App


// How will the card know if it has been clicked thus far?
  // You need to pass down the ID, 
  // You need to store all the clicked cards in array
  // Each time a card is click, map down the array and find out if it is there

  // Another approach
  // Pass an "isChosen" flag on each card with a bolean value, initialize with false
  // if the card has been clicked, isChosen is set to true,
  // so if (isChosen) then Game Over

    // Problem:
    // How will the parent container "App" know that the card has been clicked? How do you pass the data upwards?