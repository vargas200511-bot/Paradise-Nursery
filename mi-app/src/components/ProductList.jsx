import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../CartSlice";
import CartItem from "./CartItem";

const plantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        name: "Snake Plant",
        image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80",
        description: "Produces oxygen at night and filters indoor air toxins.",
        cost: "$15",
      },
      {
        name: "Spider Plant",
        image: "https://images.unsplash.com/photo-1572688484479-264d2332464c?auto=format&fit=crop&w=600&q=80",
        description: "Great for hanging baskets and easy to care for.",
        cost: "$12",
      },
      {
        name: "Peace Lily",
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=600&q=80",
        description: "Thrives in low light and adds lush green leaves.",
        cost: "$18",
      },
    ],
  },
  {
    category: "Aromatic & Medicinal Plants",
    plants: [
      {
        name: "Lavender",
        image: "https://images.unsplash.com/photo-1565011523534-747a8601f10a?auto=format&fit=crop&w=600&q=80",
        description: "Calming fragrance and attractive purple blooms.",
        cost: "$20",
      },
      {
        name: "Aloe Vera",
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80",
        description: "Soothing gel inside leaves and minimal watering needs.",
        cost: "$14",
      },
      {
        name: "Rosemary",
        image: "https://images.unsplash.com/photo-1515586838455-8f8f940d6853?auto=format&fit=crop&w=600&q=80",
        description: "Fragrant herb ideal for sunny spots and cooking.",
        cost: "$13",
      },
    ],
  },
];

const ProductList = ({ onHomeClick }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isInCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="company_logo" onClick={onHomeClick} style={{ cursor: "pointer" }}>
          Paradise Nursery
        </div>
        <div className="nav_links">
          <a
            href="#plants"
            onClick={(e) => {
              e.preventDefault();
              setShowCart(false);
            }}
          >
            Plants
          </a>
          <a
            href="#cart"
            onClick={(e) => {
              e.preventDefault();
              setShowCart(true);
            }}
          >
            Cart ({totalQuantity})
          </a>
        </div>
      </nav>

      {!showCart ? (
        <main id="plants" className="main_container">
          {plantsArray.map((categoryGroup) => (
            <section key={categoryGroup.category} className="container_main">
              <div className="main_topics">
                <h2>{categoryGroup.category}</h2>
              </div>
              <div className="venue_selection">
                {categoryGroup.plants.map((plant) => {
                  const added = isInCart(plant.name);
                  return (
                    <div key={plant.name} className="venue_main">
                      <img src={plant.image} alt={plant.name} />
                      <div className="text">{plant.name}</div>
                      <p>{plant.description}</p>
                      <div className="cost">{plant.cost}</div>
                      <button
                        type="button"
                        className="get_started_btn"
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? "Added to Cart" : "Add to Cart"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
};

export default ProductList;
