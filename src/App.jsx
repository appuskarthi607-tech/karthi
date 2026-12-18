import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      <header>
        <h1>FREE FIRE</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#modes">Game Modes</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="content">
          <h2>WELCOME TO</h2>
          <h1>FREE FIRE</h1>
          <p>THE WORLD OF BATTLE ROYALE</p>
          <button>PLAY NOW</button>
        </div>
      </section>

      <section className="about" id="about">
        <h2>ABOUT THE GAME</h2>
        <p>
          Enter the battlefield, survive against
          enemies and become the last player standing.
        </p>
      </section>

      <section className="modes" id="modes">
        <div className="box">
          <h2>Battle Royale</h2>
          <p>Fight and survive.</p>
        </div>

        <div className="box">
          <h2>Clash Squad</h2>
          <p>Team up and win.</p>
        </div>

        <div className="box">
          <h2>Ranked Mode</h2>
          <p>Reach the highest rank.</p>
        </div>
      </section>

      <footer>
        © 2026 Free Fire Fan Website
      </footer>
    </div>
  );
}

export default App;