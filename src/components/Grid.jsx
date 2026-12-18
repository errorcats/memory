import { useState } from "react";
import Card from "./Card";

export default function Grid({
  cards,
  openedItems,
  finishedItems,
  onCardClick,
}) {
  const [openedItems, setOpenedItems] = useState([]);
  const finishedItems = ["5"];

  const handleCardClick = (id) => {
    if (openedItems.includes(id)) {
      return;
    }
    onCardOpen();
    setOpenedItems((items) => [...items, id]);
  };

  const handleReset = () => {
    setOpenedItems([]);
  };

  const items = cards.map((item) => (
    <Card
      key={item.id}
      item={item}
      isOpened={openedItems.includes(item.id)}
      isFinished={finishedItems.includes(item.id)}
      onCardClick={onCardClick}
    />
  ));

  return (
    <>
      <button className="reset-button" type="button" onClick={handleReset}>
        Закрити всі
      </button>
      <ul className="cards">{items}</ul>
    </>
  );
}
