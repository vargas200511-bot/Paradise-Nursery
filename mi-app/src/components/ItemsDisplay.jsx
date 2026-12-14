// src/components/ItemsDisplay.jsx
import React from "react";

const ItemsDisplay = ({ items }) => {
  return (
    <div className="display_box1">
      {items.length === 0 ? (
        <p>No items selected yet.</p>
      ) : (
        <table className="table_item_data">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Unit Cost</th>
              <th scope="col">Quantity</th>
              <th scope="col">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => {
              const quantity =
                item.type === "meals" ? `For ${item.numberOfPeople} people` : item.quantity;
              const subtotal =
                item.type === "meals"
                  ? item.cost * item.numberOfPeople
                  : item.cost * item.quantity;

              return (
                <tr key={`${item.type}-${item.name}-${index}`}>
                  <td>{item.name}</td>
                  <td>${item.cost}</td>
                  <td>{quantity}</td>
                  <td>${subtotal}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ItemsDisplay;
