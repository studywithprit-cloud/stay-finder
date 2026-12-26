import React from "react";
import "./Card.css";

function Card({ title, location, price }) {
  return (
    <div className="card">
      <svg viewBox="0 0 320 164" width="100%" aria-hidden="true">
        <rect width="320" height="164" fill={title.length%2 ? "#b1ddd8" : "#ffdbbc"}/>
        <circle cx={80+title.length*4} cy="56" r="32" fill="#fff1cb"/>
        <path d="M0 120L88 40 210 164H0Z" fill="#488383"/>
        <path d="M40 164L240 63 320 106V164Z" fill="#215962"/>
        <path d="M180 140V110L203 92 226 110V140Z" fill="#fff1cb"/>
        <path d="M174 112L203 87 232 112" stroke="#cb5834" fill="none" strokeWidth="7"/>
      </svg>
      <div className="card__info">
        <h2>{title}</h2>
        <h4>{location}</h4>
        <p>{price}</p>
      </div>
    </div>
  );
}

export default Card;