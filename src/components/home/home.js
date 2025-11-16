import React from "react";
import './home.css';
import guess from "./guess.png";
import Sample from "../sample/sample";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

  const goToSample = () => {
    navigate("/sample"); 
  };

  return (
    <div className="Home">
      <h1>Welcome to the <br/>Guess the Number!</h1>
      <img src={guess} alt="Guess The Number Logo" className="home-logo" />
      <h2>Select the difficullty level:</h2>
      <div className="dif-container">
      <button onClick={() => navigate("/sample")} className="dif-level-btn">Easy</button>
      <button className="dif-level-btn">Medium</button>
      <button className="dif-level-btn">Hard</button>
      </div>
      
    </div>
  );
}

export default Home;