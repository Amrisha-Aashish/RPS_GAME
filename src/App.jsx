import { useState } from "react";
import "./App.css";

const choices = ["rock", "paper", "scissor"];

function App() {
  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const getComputerChoice = () => {
    return choices[Math.floor(Math.random() * 3)];
  };

  const determineWinner = (user, computer) => {
    if (user === computer) return "Draw";

    if (
      (user === "rock" && computer === "scissor") ||
      (user === "paper" && computer === "rock") ||
      (user === "scissor" && computer === "paper")
    ) {
      return "User Wins";
    }

    return "Computer Wins";
  };

  const handleClick = (choice) => {
    const compChoice = getComputerChoice();

    setUserChoice(choice);
    setComputerChoice(compChoice);

    const winner = determineWinner(choice, compChoice);
    setResult(winner);

    if (winner === "User Wins") {
      setUserScore(userScore + 1);
      setStreak(streak + 1);
    } else if (winner === "Computer Wins") {
      setComputerScore(computerScore + 1);
      setStreak(0);
    }
  };

  const resetGame = () => {
    setUserChoice("");
    setComputerChoice("");
    setResult("");
    setUserScore(0);
    setComputerScore(0);
    setStreak(0);
  };

  return (
    <div className="container">
      <h1>Rock Paper Scissors</h1>

      {/* Players */}
      <div className="players">
        <h2>User 🧑 vs Computer 🤖</h2>
      </div>

      {/* Moves */}
      <div className="moves">
        <p>User Move: {userChoice || "-"}</p>
        <p>Computer Move: {computerChoice || "-"}</p>
      </div>

      {/* Scores */}
      <div className="scores">
        <p>User Score: {userScore}</p>
        <p>Computer Score: {computerScore}</p>
      </div>

      {/* Result */}
      <div className="result">
        <h2>{result}</h2>
        <p>🔥 Streak: {streak}</p>
      </div>

      {/* Buttons */}
      <div className="buttons">
        <button onClick={() => handleClick("rock")}>Rock</button>
        <button onClick={() => handleClick("paper")}>Paper</button>
        <button onClick={() => handleClick("scissor")}>Scissor</button>
      </div>

      {/* Reset */}
      <button className="reset" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
}

export default App;