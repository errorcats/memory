import { useState } from "react";
import Grid from "./components/Grid";
import { cards } from "./data/data";

export default function App() {
  const [openedItems, setOpenedItems] = useState([]);
  const [flipsCount, setFlipsCount] = useState(0);
  const finishedItems = ["5"];

  const handleCardClick = (id) => {
    if (openedItems.includes(id)) {
      return;
    }
    setFlipsCount((count) => count + 1);
    setOpenedItems((items) => [...items, id]);
  };

  return (
    <section className="game">
      <h1 className="game-title">Memory</h1>
      <p className="stats">
        Відкрито карток: <b>{flipsCount}</b>
      </p>
      <Grid
        cards={cards}
        openedItems={openedItems}
        finishedItems={finishedItems}
        onCardClick={handleCardClick}
      />
    </section>
  );
}
