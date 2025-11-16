import React, {useState} from 'react';
import './sample.css';
import NumberGenerator from '../number-generator/number-generator'; 


export default function Sample(){

    const [generated, setGenerated] = useState(null);
    const [playerGuess, setPlayerGuess] = useState("");
    const [result, setResult] = useState("");
    const [guessHistory, setGuessHistory] = useState([]);
    const [lives, setLives] = useState(7);

    function playerGuessInput(event){
        setPlayerGuess(event.target.value)
    }

    function handleGuess(){
        let currentGenerated = generated;
        if (currentGenerated === null) {
            currentGenerated = NumberGenerator(); 
            setGenerated(currentGenerated);
          }
          
        const guess = Number(playerGuess);

        if (!playerGuess) {
            setResult("Please enter a number first!");
            return;
          }

        if (guess === currentGenerated){
            setResult("Your answer is correct!!!")
        }else if (guess < currentGenerated){
            setResult("Your guess should be Higher!")
        }else {setResult("Your guess should be Lower!")}

        setGuessHistory((prev) => [...prev, playerGuess]);
        console.log(currentGenerated)
        
        if(lives > 1){
            setLives(lives-1)
        }else{
            setResult("Game Over :(")
            
        }
    }

    return(
    <div className='sample'>
      <h1>	Pick a number between 1 and 100.<br/>
      You will have {lives} turns.</h1>
      <input type="number" placeholder='Write a Number here' onChange={playerGuessInput} />
      <button onClick={handleGuess} disabled={lives < 0}>Check your Guess!</button>
        <ol>
            {guessHistory.map((guess, index) => (
            <ul key={index}>Your No {index+1} Guess: {guess}</ul>
             ))}
        </ol>
      <h3>{result}</h3>
    </div>
    );
}

