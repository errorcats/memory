import { useEffect, useState } from "react";
import Grid from "./components/Grid";
import { cards } from "./data/data";
// плавне закрития карток
import { TIMEOUT } from "./settings.js";

export default function App() {
  const [openedItems, setOpenedItems] = useState([]);
  const [finishedItems, setFinishedItems] = useState([]);
  const [movesCount, setMovesCount] = useState(0);

  useEffect(() => {
    if (openedItems.length < 2) {
      return;
    }
    const timerId = setTimeout(() => {
      setOpenedItems([]);
    }, TIMEOUT);
    return () => clearTimeout(timerId);
  }, [openedItems]);

  const checkPair = (firstId, secondId) => {
    const first = cards.find((item) => item.id === firstId);
    const second = cards.find((item) => item.id === secondId);
    if (first.url === second.url) {
      // Список завершених картків
      setFinishedItems((items) => [...items, firstId, secondId]);
      setOpenedItems([]);
    }
  };

  const handleCardClick = (id) => {
    if (openedItems.includes(id)) {
      return;
    }
    // перевірка кликів
    switch (openedItems.length) {
      case 0:
        setOpenedItems([id]);
        break;
      case 1:
        setOpenedItems((items) => [...items, id]);
        setMovesCount((count) => count + 1);
        checkPair(openedItems[0], id);
        break;
      default:
        setOpenedItems([]);
    }
  };

  return (
    <section className="game">
      <h1 className="game-title">Memory</h1>
      <p className="stats">
        Ходів: <b>{movesCount}</b>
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
