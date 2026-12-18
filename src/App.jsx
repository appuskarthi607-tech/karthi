import React from "react";
import "./App.css";

function App() {
  return (
    <div className="website">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">MyWebsite</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Welcome Section */}
      <section className="hero" id="home">
        <h1>Welcome to React!</h1>

        <p>
          Learn React and build your first website.
        </p>

        <button onClick={() => alert("Welcome to React!")}>
          Get Started
        </button>
      </section>

      {/* Feature Cards */}
      <section className="cards" id="services">

        <div className="card">
          <h2>HTML</h2>
          <p>Learn website structure.</p>
        </div>

        <div className="card">
          <h2>CSS</h2>
          <p>Learn website styling.</p>
        </div>

        <div className="card">
          <h2>React</h2>
          <p>Build interactive websites.</p>
        </div>

      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 MyWebsite | Created with React</p>
      </footer>

    </div>
  );
}

export default App;