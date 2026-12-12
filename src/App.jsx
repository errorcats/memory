import { useState } from "react";
import Grid from "./components/Grid";
import { cards } from "./data/data";

export default function App() {
  const [flipsCount, setFlipsCount] = useState(0);

  const handleCardOpen = () => {
    setFlipsCount((count) => count + 1);
  };

  return (
    <section className="game">
      <h1 className="game-title">Memory</h1>
      <p className="stats">
        Відкрито карток: <b>{flipsCount}</b>
      </p>
      <Grid cards={cards} onCardOpen={handleCardOpen} />
    </section>
  );
}
