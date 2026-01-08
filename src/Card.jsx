import { useState } from "react";

function Card({ item, onDelete }) {
  const [removing, setRemoving] = useState(false);

  const handleDelete = (e) => {
    e.stopPropagation();
    setRemoving(true);

    setTimeout(() => {
      onDelete(item.id);
    }, 500); 
  };

  return (
    <div
      className={`card ${removing ? "removing" : ""}`}
      onClick={() => console.log(item)}
    >
      <img src={item.thumbnail} alt={item.title} />
      <h3>{item.title}</h3>
      <p>{item.description}</p>

      <button className="delete-btn" onClick={handleDelete}>
        🗑
      </button>
    </div>
  );
}

export default Card;
