import { useState, useEffect } from 'react'
import './assets/board.css'
import './assets/card.css'


function App() {

  return (
    <>
     <h1>Test your memory</h1>
     <div className="board">
      <Card pokemonName="charizard"/>
      <Card pokemonName="pikachu"/>
      <Card pokemonName="arceus"/>
      <Card pokemonName="Yveltal"/>
      <Card pokemonName="Meowscarada"/>
      <Card pokemonName="Hoopa"/>
      <Card pokemonName="Manaphy"/>
      <Card pokemonName="Pachirisu"/>
      <Card pokemonName="Spheal"/>
      <Card pokemonName="Gible"/>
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
      </div>
    </>
  )
}

export default App
