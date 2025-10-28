import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import AddItem from "./components/AddItem";
import ItemList from "./components/ItemList";

function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Susu", completed: false },
    { id: 2, name: "Roti", completed: true },
    { id: 3, name: "Telur", completed: false },
  ]);

  // Fungsi untuk menambah item baru
  const addItem = (itemName) => {
    const newItem = {
      id: Date.now(),
      name: itemName,
      completed: false,
    };
    setItems([...items, newItem]);
  };

  // Fungsi untuk menandai item selesai/belum
  const toggleItem = (itemId) => {
    setItems(
      items.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // Fungsi untuk menghapus item
  const deleteItem = (itemId) => {
    setItems(items.filter((item) => item.id !== itemId));
  };

  return (
    <div className="app">
      <Header title="Daftar Belanja Saya" />
      <div className="container">
        <AddItem onAddItem={addItem} />
        <ItemList
          items={items}
          onToggleItem={toggleItem}
          onDeleteItem={deleteItem}
        />
      </div>
    </div>
  );
}

export default App;
