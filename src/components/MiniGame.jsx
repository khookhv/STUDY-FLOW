import { useState } from "react";

const emojis = [
  "🌷", "🦋", "🍓", "🌙",
  "⭐", "🎀", "🍒", "💜"
];

function shuffleCards() {
  const cards = emojis.flatMap((symbol, index) => [
    { id: index * 2, symbol },
    { id: index * 2 + 1, symbol }
  ]);

  return cards.sort(() => Math.random() - 0.5);
}

function MiniGame() {
  const [cards, setCards] = useState(shuffleCards);
  const [opened, setOpened] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  function flipCard(id) {
    if (matched.includes(id) || opened.includes(id)) return;

    if (opened.length === 2) {
      setOpened([id]);
      return;
    }

    const next = [...opened, id];
    setOpened(next);

    if (next.length === 2) {
      setMoves(prev => prev + 1);

      const first = cards.find(card => card.id === next[0]);
      const second = cards.find(card => card.id === next[1]);

      if (first.symbol === second.symbol) {
        setMatched(prev => [...prev, ...next]);
      }
    }
  }

  function restartGame() {
    setCards(shuffleCards());
    setOpened([]);
    setMatched([]);
    setMoves(0);
  }

  return (
    <section className="mini-game">

      <p className="subtitle">TAKE A LITTLE BREAK</p>
      <h2>Memory Match 🌸</h2>
      <p>Find all matching pairs!</p>

      <div className="game-stats">
        <span>Moves: {moves}</span>
        <span>Matches: {matched.length / 2}/8</span>
      </div>

      <div className="game-grid">
        {cards.map(card => {
          const visible =
            opened.includes(card.id) ||
            matched.includes(card.id);

          return (
            <button
              key={card.id}
              className={`game-card ${visible ? "flipped" : ""}`}
              onClick={() => flipCard(card.id)}
              disabled={matched.includes(card.id)}
            >
              {visible ? card.symbol : "?"}
            </button>
          );
        })}
      </div>

      {matched.length === 16 && (
        <div className="win-message">
          <h3>You won! 🎉</h3>
          <p>You're amazing!</p>
        </div>
      )}

      <button className="restart-btn" onClick={restartGame}>
        ↻ Restart Game
      </button>

    </section>
  );
}

export default MiniGame;