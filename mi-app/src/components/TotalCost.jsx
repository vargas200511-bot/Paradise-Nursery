// src/components/TotalCost.jsx
import React from "react";

const TotalCost = ({ grandTotal, handleClick, ItemsDisplay }) => {
  return (
    <div className="pricing-app">
      <div className="display_box">
        <div className="header">
          <h3 className="pre_heading">Total cost for the event</h3>
        </div>
        <h2 className="price_indication">${grandTotal}</h2>
        <ItemsDisplay />
        <div className="btn_wrapper">
          <button
            type="button"
            className="get-started-btn"
            onClick={handleClick}
          >
            Back to Selection
          </button>
        </div>
      </div>
    </div>
  );
};

export default TotalCost;
