import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Stay Finder · Sample listings only. No bookings or payments.</p>
    </footer>
  );
}

export default Footer;