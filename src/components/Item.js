import React from "react";

const Item = ({ item, onToggle, onDelete }) => {
  return (
    <div className={`item ${item.completed ? "completed" : ""}`}>
      <div className="item-content">
        <input
          type="checkbox"
          className="item-checkbox"
          checked={item.completed}
          onChange={() => onToggle(item.id)}
        />
        <span className="item-name">{item.name}</span>
      </div>
      <div className="item-actions">
        <button className="delete-btn" onClick={() => onDelete(item.id)}>
          Hapus
        </button>
      </div>
    </div>
  );
};

export default Item;
