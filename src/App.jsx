import { useState, useEffect } from 'react'
import './assets/board.css'
import './assets/card.css'
import pokedex from "./utils/data.js";

function App() {
  const [selected, setSelected] = useState([]);
  const [shuffledPokedex, setShuffledPokedex] = useState([...pokedex]);
  const [gameOver, setGameOver] = useState(false)

  function isClicked (pokemon) {
    const nextSelected = [...selected.slice(0,0), pokemon, ...selected.slice(0)]
    const clearArray = [];

    if (selected.includes(pokemon)) {
      setGameOver(true)
      setSelected(clearArray)
      return
    } else {
      setSelected(nextSelected)
      shuffle(shuffledPokedex)
    }
  }

  function shuffle(array) {
    const newArray = [...array]
    newArray.sort(() => Math.random() - 0.5).reverse();    
    setShuffledPokedex(newArray);
  }

  return (
    <>
     <h1>Test your memory</h1>
     <div className="board" >
      {
        shuffledPokedex.map(id => <Card pokemonId={id} key={id} onClick={() => isClicked(id)}/>)
      }
     </div>
     <div className={gameOver ? "modal show" : "modal"}>
      <div className='gameOver'>
        <h2>Game Over</h2>
        <button>Restart</button>
      </div>
     </div>
    </>
  )
}


function Card({pokemonId, onClick}) {
  const [pokemonImage, setPokemonImage] = useState(null)
  const [pokemonName, setPokemonName] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}/`);
      
      const data = await response.json()
      // console.log(data);
      
      const imageURL = data.sprites.front_default;
      const name = data.species.name;
      const formattedName = name
      .replaceAll("-", " ")
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");      
      setPokemonImage(imageURL)
      setPokemonName(formattedName)
    };
      fetchData();
  }, [pokemonId]);

  return (
    <>
      <div className="card" onClick={onClick}>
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