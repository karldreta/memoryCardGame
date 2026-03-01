import { useState, useEffect} from 'react'
import './assets/board.css'
import './assets/card.css'
import pokedex from "./utils/data.js";

function App() {
  const [selected, setSelected] = useState([]);
  const [shuffledPokedex, setShuffledPokedex] = useState([...pokedex]);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0)

  function isClicked (pokemon) {
    const nextSelected = [...selected.slice(0,0), pokemon, ...selected.slice(0)]
    const clearArray = [];    

    if (selected.includes(pokemon)) {
      if (bestScore < score) setBestScore(score)
      setScore(0)
      setGameOver(true)
      setSelected(clearArray)
    } 
    else {
      setSelected(nextSelected);
      setScore(score => score + 1)
      // console.log(bestScore);
      shuffle(shuffledPokedex);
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
      <div className='scoreBoard'>
        <h2>Best Score: {bestScore}</h2>
        <h4>Score: {score}</h4>
      </div>
     <div className="board" >
      {
        shuffledPokedex.map(id => <Card pokemonId={id} key={id} onClick={() => isClicked(id)}/>)
      }
     </div>
     <div className={gameOver ? "modal show" : "modal"}>
      <div className='gameOver'>
        <h3>Game Over</h3>
        <div className="btnContainer">
        <button onClick={() => setGameOver(false)}>Replay</button>
        <button onClick={() => window.location.reload()}>Restart Game</button>
        </div>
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

// function GameOver/Congratulations () {
  
// }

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




// For the Score board =>
  // You can simply keep track of each click before setGameOver is called.

// What if the user ultimately finds all the pokemons? => create congratulations function
  // If score equals to pokedex.length => congratulationsModal.show!
  // pokedex.length === selected.length