import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import houses from "./housesData";
import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <main>
        <section className="banner">
          <h1>Book unique places to stay and things to do.</h1>
          <p>Discover entire homes and rooms perfect for any trip.</p>
        </section>
        <div className="app__cards">
          {houses.map((house, idx) => (
            <Card
              key={idx}
              image={house.image}
              title={house.title}
              location={house.location}
              price={house.price}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;