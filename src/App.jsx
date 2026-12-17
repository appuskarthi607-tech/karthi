import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">

      {/* Navbar */}
      <nav className="navbar">
        <h2>MyWebsite</h2>

        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Welcome Section */}
      <section className="hero">
        <h1>Welcome to React!</h1>

        <p>
          Learn React and build your first website.
        </p>

        <button>Get Started</button>
      </section>

      {/* Cards Section */}
      <section className="cards">

        <div className="card">
          <h3>HTML</h3>
          <p>Learn website structure.</p>
        </div>

        <div className="card">
          <h3>CSS</h3>
          <p>Learn website styling.</p>
        </div>

        <div className="card">
          <h3>React</h3>
          <p>Build interactive websites.</p>
        </div>

      </section>

    </div>
  );
}

export default App;