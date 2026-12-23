import React from "react";
import "./Card.css";

function Card({ image, title, location, price }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <div className="card__info">
        <h2>{title}</h2>
        <h4>{location}</h4>
        <p>{price}</p>
      </div>
    </div>
  );
}

export default Card;