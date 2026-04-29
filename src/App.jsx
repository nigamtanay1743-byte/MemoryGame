import { useEffect, useState } from "react";
import "./App.css";

const cardImages = [
  { src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400", matched: false },
  { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400", matched: false },
  { src: "https://images.unsplash.com/photo-1493244040629-496f6d136cc3?w=400", matched: false },
  { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400", matched: false },
  { src: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=400", matched: false },
  { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400", matched: false },
];

export default function App() {
  const [cards, setCards] = useState([]);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [turns, setTurns] = useState(0);
  const [level, setLevel] = useState("medium");
  const [darkMode, setDarkMode] = useState(true);

  // 🎸 MUSIC STATE
  const [playMusic, setPlayMusic] = useState(false);

  const [time, setTime] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  const shuffleCards = (selectedLevel = level) => {
    let numPairs;
    if (selectedLevel === "easy") numPairs = 4;
    else if (selectedLevel === "medium") numPairs = 6;
    else numPairs = 6;

    const selected = cardImages.slice(0, numPairs);

    const shuffled = [...selected, ...selected]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: crypto.randomUUID() }));

    setCards(shuffled);
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns(0);
    setTime(0);
    setGameStarted(false);
    setGameWon(false);
  };

  const handleChoice = (card) => {
    if (!disabled && card !== choiceOne) {
      if (!gameStarted) setGameStarted(true);
      choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
    }
  };

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);

      if (choiceOne.src === choiceTwo.src) {
        setCards((prev) =>
          prev.map((card) =>
            card.src === choiceOne.src
              ? { ...card, matched: true }
              : card
          )
        );
        resetTurn();
      } else {
        setTimeout(resetTurn, 800);
      }
    }
  }, [choiceOne, choiceTwo]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
    setTurns((t) => t + 1);
  };

  // ⏱ TIMER
  useEffect(() => {
    let interval;
    if (gameStarted && !gameWon) {
      interval = setInterval(() => setTime((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [gameStarted, gameWon]);

  // 🏆 WIN
  useEffect(() => {
    if (cards.length > 0 && cards.every((c) => c.matched)) {
      setGameWon(true);
    }
  }, [cards]);

  useEffect(() => {
    shuffleCards(level);
  }, [level]);

  return (
    <>
      {/* 🎸 YOUTUBE MUSIC */}
      {playMusic && (
        <iframe
          width="0"
          height="0"
          src="https://www.youtube.com/embed/hTWKbfoikeg?autoplay=1&loop=1&playlist=hTWKbfoikeg"
          allow="autoplay"
          style={{ display: "none" }}
        ></iframe>
      )}

      <div className={darkMode ? "app dark" : "app light"}>

        {/* SIDEBAR */}
        <div className="sidebar">
          <h2>Levels</h2>

          {["easy", "medium", "hard"].map((lvl) => (
            <button
              key={lvl}
              className={level === lvl ? "active" : ""}
              onClick={() => setLevel(lvl)}
            >
              {lvl}
            </button>
          ))}

          {/* 🎸 MUSIC BUTTON */}
          <button onClick={() => setPlayMusic(!playMusic)}>
            {playMusic ? "🔇 Stop Music" : "🎸 Play Nirvana"}
          </button>

          {/* THEME */}
          <div className="toggle">
            🌙
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            ☀️
          </div>
        </div>

        {/* MAIN */}
        <div className="main">
          <h1>Memory Game</h1>
          <button onClick={() => shuffleCards(level)}>New Game</button>

          <div className="grid">
            {cards.map((card) => (
              <div className="card" key={card.id}>
                <div
                  className={`card-inner ${
                    card === choiceOne ||
                    card === choiceTwo ||
                    card.matched
                      ? "flipped"
                      : ""
                  } ${card.matched ? "matched" : ""}`}
                >
                  <img className="front" src={card.src} alt="" />
                  <img
                    className="back"
                    src="https://images.unsplash.com/photo-1542887800-faca0261c9e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fGRhcmt8ZW58MHx8MHx8fDA%3D"
                    alt=""
                    onClick={() => handleChoice(card)}
                  />
                </div>
              </div>
            ))}
          </div>

          <p>Turns: {turns}</p>
          <p>⏱ Time: {time}s</p>
          <p>Level: {level}</p>
        </div>

        {/* WIN MODAL */}
        {gameWon && (
          <div className="modal">
            <div className="modal-box">
              <h2>🎉 You Won!</h2>
              <p>Turns: {turns}</p>
              <p>Time: {time}s</p>
              <button onClick={() => shuffleCards(level)}>
                Play Again
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}