import React, { useState } from "react";

const AddItem = ({ onAddItem }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddItem(inputValue.trim());
      setInputValue("");
    }
  };

  return (
    <form className="add-item" onSubmit={handleSubmit}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Tambahkan item belanja..."
        maxLength={50}
      />
      <button type="submit">Tambah</button>
    </form>
  );
};

export default AddItem;
