export default function Card({ item, isOpened, isFinished, onCardClick }) {
  const { id, url } = item;

  const className = `card ${isOpened ? "opened" : ""} ${isFinished ? "finished" : ""}`;

  const handleClick = () => {
    if (isFinished) {
      return;
    }
    onCardClick(id);
  };

  return (
    <li className={className} onClick={handleClick}>
      {isFinished ? (
        <span className="card-shield">🛡️</span>
      ) : (
        <img className="card-face" src={url} alt="" />
      )}
    </li>
  );
}
