import { useState, useEffect } from 'react'


function App() {

  return (
    <>
     <h1>Test your memory</h1>
     <div className="board">
      <Card pokemonName="charizard" />
      <Card pokemonName="pikachu"/>
      <Card pokemonName="arceus"/>
      <Card pokemonName="Yveltal"/>
      <Card pokemonName="Meowscarada"/>
      <Card pokemonName="Hoopa"/>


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
