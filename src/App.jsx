import React, { useState } from "react";
import "./App.css";

const foods = [
  {
    name: "Chicken Burger",
    price: "₹149",
    category: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
  },
  {
    name: "Italian Pizza",
    price: "₹249",
    category: "Pizza",
    image: "https://images.unsplash.com/photo- pizza"
  },
  {
    name: "French Fries",
    price: "₹99",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
  },
  {
    name: "Fresh Pasta",
    price: "₹199",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
  }
];

function App() {
  const [category, setCategory] = useState("All");

  const filteredFoods =
    category === "All"
      ? foods
      : foods.filter(food => food.category === category);

  return (
    <div className="website">

      <nav className="navbar">
        <h2>Food<span>Zone.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#menu" className="nav-btn">Order Now</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">WELCOME TO FOODZONE</p>

          <h1>
            Delicious Food<br />
            <span>For Everyone</span>
          </h1>

          <p>
            Enjoy delicious meals made with fresh
            ingredients and love.
          </p>

          <a href="#menu" className="main-btn">
            Explore Menu →
          </a>
        </div>
      </section>

      <section className="menu" id="menu">
        <h2>Our Popular Menu</h2>
        <p>Choose your favourite food</p>

        <div className="categories">
          {["All", "Burger", "Pizza", "Snacks"].map(item => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="food-container">
          {filteredFoods.map((food, index) => (
            <div className="food-card" key={index}>
              <img src={food.image} alt={food.name} />

              <h3>{food.name}</h3>

              <p>{food.price}</p>

              <button
                onClick={() => alert(food.name + " selected!")}
              >
                Order Now
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <h2>Why Choose FoodZone?</h2>
        <p>
          Fresh ingredients, delicious recipes,
          friendly service and amazing taste.
        </p>
      </section>

      <footer id="contact">
        <h2>FoodZone.</h2>
        <p>Delicious Food, Happy Life!</p>
        <p>© 2026 FoodZone. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;