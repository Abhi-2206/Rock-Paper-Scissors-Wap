import { useState } from "react";
import "./App.css";

function App() {
  let [humanCount, sethumanCount] = useState(0);
  let [computerCount, setcomputerCount] = useState(0);
  let [humanInput, setHumanInput] = useState("");
  let [computerInput, setComputerInput] = useState("");

  let [rounds, setRounds] = useState(0);
  let [currentRound, setCurrentRound] = useState(0);
  let [streak, setStreak] = useState(0);

  function scores(event) {
    if (rounds === 0) {
      alert("Enter rounds first");
      return;
    }

    if (currentRound >= rounds) {
      alert("Game Over");
      return;
    }

    let result = Math.floor(Math.random() * 3) + 1;

    if (result === 1) {
      setComputerInput("✂");
    } else if (result === 2) {
      setComputerInput("📃");
    } else {
      setComputerInput("🪨");
    }

    let choice = 0;
    let emoji = event.target.innerHTML;

    if (emoji === "✂") {
      choice = 1;
    } else if (emoji === "📃") {
      choice = 2;
    } else if (emoji === "🪨") {
      choice = 3;
    }

    setHumanInput(emoji);

    if (
      (result === 1 && choice === 2) ||
      (result === 2 && choice === 3) ||
      (result === 3 && choice === 1)
    ) {
      setcomputerCount((prev) => prev + 1);
      setStreak(0);
    } else if (result === choice) {
    } else {
      sethumanCount((prev) => prev + 1);
      setStreak((prev) => prev + 1);
    }

    setCurrentRound((prev) => prev + 1);
  }

  return (
    <>
      <span>Enter Rounds: </span>
      <input
        type="number"
        placeholder="Enter Rounds"
        onChange={(e) => setRounds(Number(e.target.value))}
      />

      <div>
        <h2>Round: {currentRound} / {rounds}</h2>
        <h3>Streak: {streak}</h3>

        <h1>You:Computer</h1>
        <h1>
          {humanInput}:{computerInput}
        </h1>
        <h1>
          {humanCount}:{computerCount}
        </h1>
      </div>

      <div style={{ display: "flex" }}>
        <button
          onClick={scores}
          style={{ width: "60px", height: "60px", fontSize: "40px" }}
        >
          ✂
        </button>
        <button
          onClick={scores}
          style={{ width: "60px", height: "60px", fontSize: "40px" }}
        >
          🪨
        </button>
        <button
          onClick={scores}
          style={{ width: "60px", height: "60px", fontSize: "40px" }}
        >
          📃
        </button>
      </div>
    </>
  );
}

export default App;