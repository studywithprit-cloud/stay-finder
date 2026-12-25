import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <span role="img" aria-label="home">🏠</span> Stay Finder
      </div>
      <nav className="header__nav">
        <a href="#explore">Explore</a>
      </nav>
    </header>
  );
}

export default Header;