import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { incrementQuantity, decrementQuantity } from "../store/venueSlice";
import { incrementAvQuantity, decrementAvQuantity } from "../store/avSlice";
import { toggleMealSelection } from "../store/mealsSlice";
import TotalCost from "./TotalCost";
import ItemsDisplay from "./ItemsDisplay";

const ConferenceEvent = () => {
  const [showItems, setShowItems] = useState(false);
  const [numberOfPeople, setNumberOfPeople] = useState(1);

  const venueItems = useSelector((state) => state.venue);
  const avItems = useSelector((state) => state.av);
  const mealsItems = useSelector((state) => state.meals);
  const dispatch = useDispatch();

  const handleIncrementQuantity = (index) => {
    if (
      venueItems[index].name === "Auditorium Hall (Capacity:200)" &&
      venueItems[index].quantity >= 3
    ) {
      return;
    }
    dispatch(incrementQuantity(index));
  };

  const handleDecrementQuantity = (index) => {
    if (
      venueItems[index].name === "Auditorium Hall (Capacity:200)" &&
      venueItems[index].quantity <= 0
    ) {
      return;
    }
    dispatch(decrementQuantity(index));
  };

  const handleIncrementAvQuantity = (index) => {
    dispatch(incrementAvQuantity(index));
  };

  const handleDecrementAvQuantity = (index) => {
    dispatch(decrementAvQuantity(index));
  };

  const handleMealSelection = (index) => {
    dispatch(toggleMealSelection(index));
  };

  const calculateTotalCost = (section) => {
    let totalCost = 0;
    if (section === "venue") {
      venueItems.forEach((item) => {
        totalCost += item.cost * item.quantity;
      });
    } else if (section === "av") {
      avItems.forEach((item) => {
        totalCost += item.cost * item.quantity;
      });
    } else if (section === "meals") {
      mealsItems.forEach((item) => {
        if (item.selected) {
          totalCost += item.cost * numberOfPeople;
        }
      });
    }
    return totalCost;
  };

  const venueTotalCost = calculateTotalCost("venue");
  const avTotalCost = calculateTotalCost("av");
  const mealsTotalCost = calculateTotalCost("meals");

  const totalCosts = {
    venue: venueTotalCost,
    av: avTotalCost,
    meals: mealsTotalCost,
  };

  const grandTotal = venueTotalCost + avTotalCost + mealsTotalCost;

  const navigateToProducts = (idType) => {
    if (idType === "#venue" || idType === "#addons" || idType === "#meals") {
      if (showItems) {
        setShowItems(false);
      }
    }
  };

  const getItemsFromVenue = () => {
    const items = [];
    venueItems.forEach((item) => {
      if (item.quantity > 0) {
        items.push({ ...item, type: "venue" });
      }
    });
    return items;
  };

  const getItemsFromAv = () => {
    const items = [];
    avItems.forEach((item) => {
      if (item.quantity > 0) {
        items.push({ ...item, type: "av" });
      }
    });
    return items;
  };

  const getItemsFromMeals = () => {
    const items = [];
    mealsItems.forEach((item) => {
      if (item.selected) {
        items.push({
          ...item,
          type: "meals",
          numberOfPeople: numberOfPeople,
        });
      }
    });
    return items;
  };

  const items = [
    ...getItemsFromVenue(),
    ...getItemsFromAv(),
    ...getItemsFromMeals(),
  ];

  return (
    <>
      <header className="navbar" aria-label="Main navigation">
        <div className="company_logo">Conference Expense Planner</div>
        <nav className="nav_links">
          <a href="#venue" onClick={() => navigateToProducts("#venue")}>
            Venue
          </a>
          <a href="#addons" onClick={() => navigateToProducts("#addons")}>
            Add-ons
          </a>
          <a href="#meals" onClick={() => navigateToProducts("#meals")}>
            Meals
          </a>
        </nav>
        <button
          type="button"
          className="details_button"
          onClick={() => setShowItems(!showItems)}
        >
          Show Details
        </button>
      </header>

      <main className="main_container">
        {!showItems ? (
          <div className="items-information">
            {/* SECCIÓN 1: SALAS */}
            <section id="venue" className="venue_container container_main">
              <div className="main_topics">
                <h2>Venue Room Selection</h2>
              </div>
              <div className="venue_selection">
                {venueItems.map((item, index) => (
                  <div className="venue_main" key={item.name}>
                    <img src={item.img} alt={item.name} />
                    <div className="text">{item.name}</div>
                    <div className="cost">${item.cost}</div>
                    <div className="button_container">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => handleDecrementQuantity(index)}
                      >
                        -
                      </button>
                      <span className="selected_count">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => handleIncrementQuantity(index)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="total_cost">Total Cost: ${venueTotalCost}</div>
            </section>

            {/* SECCIÓN 2: COMPLEMENTOS */}
            <section id="addons" className="venue_container container_main">
              <div className="main_topics">
                <h2>Add-ons Selection</h2>
              </div>
              <div className="addons_selection">
                {avItems.map((item, index) => (
                  <div className="venue_main" key={item.name}>
                    <img src={item.img} alt={item.name} />
                    <div className="text">{item.name}</div>
                    <div className="cost">${item.cost}</div>
                    <div className="button_container">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => handleDecrementAvQuantity(index)}
                      >
                        -
                      </button>
                      <span className="selected_count">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => handleIncrementAvQuantity(index)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="total_cost">Total Cost: ${avTotalCost}</div>
            </section>

            {/* SECCIÓN 3: COMIDAS */}
            <section id="meals" className="venue_container container_main">
              <div className="main_topics">
                <h2>Meals Selection</h2>
              </div>
              <div className="input-container">
                <label htmlFor="numberOfPeople">
                  <strong>Number of People:</strong>
                </label>
                <input
                  id="numberOfPeople"
                  type="number"
                  min="1"
                  value={numberOfPeople}
                  onChange={(e) => {
                    const value = parseInt(e.target.value, 10);
                    setNumberOfPeople(Number.isNaN(value) || value < 1 ? 1 : value);
                  }}
                />
              </div>
              <div className="meal_selection">
                {mealsItems.map((item, index) => (
                  <div className="meal_item" key={item.name}>
                    <input
                      type="checkbox"
                      id={`meal_${index}`}
                      checked={item.selected}
                      onChange={() => handleMealSelection(index)}
                    />
                    <label htmlFor={`meal_${index}`}>
                      {item.name} — ${item.cost}
                    </label>
                  </div>
                ))}
              </div>
              <div className="total_cost">Total Cost: ${mealsTotalCost}</div>
            </section>
          </div>
        ) : (
          <div className="total_amount_detail">
            <TotalCost
              totalCosts={totalCosts}
              grandTotal={grandTotal}
              handleClick={() => setShowItems(false)}
              ItemsDisplay={() => <ItemsDisplay items={items} />}
            />
          </div>
        )}
      </main>
    </>
  );
};

export default ConferenceEvent;
