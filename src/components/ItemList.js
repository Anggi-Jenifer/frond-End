import React from "react";
import Item from "./Item";

const ItemList = ({ items, onToggleItem, onDeleteItem }) => {
  const completedCount = items.filter((item) => item.completed).length;
  const totalCount = items.length;

  if (items.length === 0) {
    return (
      <div className="item-list">
        <div className="empty-state">
          Daftar belanja kosong. Tambahkan item pertama Anda!
        </div>
      </div>
    );
  }

  return (
    <div className="item-list">
      <div className="stats">
        {completedCount} dari {totalCount} item telah dibeli (
        {Math.round((completedCount / totalCount) * 100)}%)
      </div>
      {items.map((item) => (
        <Item
          key={item.id}
          item={item}
          onToggle={onToggleItem}
          onDelete={onDeleteItem}
        />
      ))}
    </div>
  );
};

export default ItemList;
