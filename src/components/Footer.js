import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Airbnb Clone by EaterJuiceniga. Not affiliated with Airbnb.</p>
    </footer>
  );
}

export default Footer;