import React, {useState} from 'react';
import './sample.css';
import NumberGenerator from '../number-generator/number-generator'; 
import redHeart from '../../images/red-heart.png';
import grayHeart from '../../images/gray-heart.png';
import { useNavigate } from "react-router-dom";
import easyImg from '../../images/easy.png';
import mediumImg from '../../images/medium.png';
import hardImg from '../../images/hard.png';



export default function Sample({level}){
    const navigate = useNavigate();
    const [generated, setGenerated] = useState(null);
    const [playerGuess, setPlayerGuess] = useState("");
    const [result, setResult] = useState("");
    const [guessHistory, setGuessHistory] = useState([]);
    const [lives, setLives] = useState(7);
    const [isCorrect, setIsCorrect] = useState(null);

    let levelImage;

    if (level === 10) {
      levelImage = easyImg;
    } else if (level === 100) {
      levelImage = mediumImg;
    } else if (level === 1000) {
      levelImage = hardImg;
    }

    function playerGuessInput(event){
        setPlayerGuess(event.target.value)
    }

    

    function handleGuess(){
       
        let currentGenerated = generated;
        if (currentGenerated === null) {
            currentGenerated = NumberGenerator({level}); 
            setGenerated(currentGenerated);
          }
          
        const guess = Number(playerGuess);

        if (!playerGuess) {
            setResult("Please enter a number first!");
            return;
          }

        if (guess === currentGenerated){
            setResult("Your answer is correct!!!")
            setIsCorrect(true);
        }else if (guess < currentGenerated){
            setIsCorrect(false)
            setResult(`Your guess ${guess} should be Higher!`)
        }else {setIsCorrect(false)
            setResult(`Your guess ${guess} should be Lower!`)}

        setGuessHistory((prev) => [...prev, playerGuess]);
        console.log(currentGenerated)
        
        if(lives > 1){
            setLives(lives-1)
        }else if(setLives(0) && (guess === currentGenerated)) {
            setResult("Your answer is correct!!!")
        }else{
            setLives(0);
            setResult("Game Over :(");
        }
    }

    function handleKeyPress(e) {
        if (e.key === "Enter") {
          handleGuess();
        }
      }

      function restartGame() {
        setGenerated(null);
        setPlayerGuess("");
        setResult("");
        setGuessHistory([]);
        setLives(7);
        setIsCorrect(null);
      }

    return(
    <div className='sample'>

        <img src={levelImage} alt="difficulty image" className="level-image" />

      <h1>	Pick a number between <br/><strong>"1 and {level}"</strong><br/>
      You will have {lives} turns.</h1>
      
      <div className="hearts-bar">
        {Array.from({ length: 7 }).map((_, index) => (
          <img
            key={index}
            src={index < lives ? redHeart : grayHeart}
            alt={index < lives ? "Life remaining" : "Life lost"}
            className="heart-icon"
          />
        ))}
      </div>
      <input type="number" placeholder='Write a Number here' onChange={playerGuessInput} onKeyDown={handleKeyPress} value={playerGuess} />
      <button onClick={handleGuess} disabled={lives <= 0}>Check your Guess!</button>
        <div className='numberOfGusses'>
            <ul>
                {guessHistory.map((guess, index) => (
                <li key={index}>Your No {index+1} Guess: {guess}</li>
                 ))}
            </ul>
        </div>
      <h3 className={isCorrect? "showResultCorrect" :"showResultIncorrect"}>{result}</h3>

      {result === "Your answer is correct!!!" && (
        <button className="restart-btn" onClick={restartGame}>
        You win! Play again?
        </button>
        )}

        {result === "Game Over :(" && (
          <button className="restart-btn" onClick={restartGame}>
            Game Over — Play again?
          </button>
        )}

        <button className="home-btn" onClick={() => navigate("/")}>
            Home
        </button>
    </div>
    );
}

