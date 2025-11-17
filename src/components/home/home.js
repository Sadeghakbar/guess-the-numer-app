import React from "react";
import './home.css';
import guess from "./guess.png";
import Sample from "../sample/sample";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();
  

  return (
    <div className="Home">
      <h1>Welcome to the <br/>Guess the Number!</h1>
      <img src={guess} alt="Guess The Number Logo" className="home-logo" />
      <h2>Select the difficullty level:</h2>


      <div className="dif-container">
      <button className="dif-level-btn" onClick={() => navigate("/game/easy")}>Easy (1-10) </button>
      <button className="dif-level-btn" onClick={() => navigate("/game/medium")}>Medium (1-100) </button>
      <button className="dif-level-btn" onClick={() => navigate("/game/hard")}>Hard (1-1000) </button>
      
      </div>
      
    </div>
  );
};
export default Home;