import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <span role="img" aria-label="home">🏠</span> Airbnb Clone
      </div>
      <nav className="header__nav">
        <a href="#explore">Explore</a>
        <a href="#become-host">Become a Host</a>
        <a href="#login">Login</a>
      </nav>
    </header>
  );
}

export default Header;