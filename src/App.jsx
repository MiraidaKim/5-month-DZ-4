import { useEffect, useState } from "react";
import { api } from "./api";
import Card from "./Card";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [deleted, setDeleted] = useState(false);

  const loadData = async () => {
    const response = await api.get("/products/category/groceries");
    setItems(response.data.products); // ⚠️ ВАЖНО
    setDeleted(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
    setDeleted(true);
  };

  return (
    <div className="app">
      <div className="header">
        <h1>Мой список карточек</h1>

        {deleted && (
          <button className="refresh-btn" onClick={loadData}>
            🔄
          </button>
        )}
      </div>

      <div className="cards">
        {items.map(item => (
          <Card
            key={item.id}
            item={item}
            onDelete={deleteItem}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
