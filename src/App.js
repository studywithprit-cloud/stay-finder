import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import houses from "./housesData";
import Card from "./components/Card";
import "./App.css";

export function filterHomes(query, budget) {
  const term = query.trim().toLowerCase();
  return houses.filter(h => (h.title + " " + h.location).toLowerCase().includes(term)
    && (!budget || Number(h.price.split("/")[0].replace(/[^0-9]/g, "")) <= Number(budget)));
}

function App() {
  const [query,setQuery] = React.useState("");
  const [budget,setBudget] = React.useState("");
  const [order,setOrder] = React.useState("original");
  const matches = filterHomes(query,budget);
  const nightly = h => Number(h.price.replace(/[^0-9]/g, ""));
  if (order !== "original") matches.sort((a,b)=>
    (nightly(a)-nightly(b)) * (order === "low" ? 1 : -1));
  return (
    <div>
      <Header />
      <main>
        <section className="banner">
          <h1>Find a stay in India</h1>
          <p>Explore sample stays by destination and nightly budget.</p>
        </section>
        <section id="explore" className="filters" aria-label="Filter stays">
          <label>Destination or home<input type="search" placeholder="Try Goa" value={query} onChange={e=>setQuery(e.target.value)} /></label>
          <label>Nightly budget (INR)<input type="number" min="0" placeholder="Any price" value={budget} onChange={e=>setBudget(e.target.value)} /></label>
          <label>Sort price<select value={order} onChange={e=>setOrder(e.target.value)}>
            <option value="original">Featured</option><option value="low">Lowest first</option>
            <option value="high">Highest first</option></select></label>
          <button onClick={()=>{setOrder("original");setQuery("");setBudget("");}}>Clear filters</button>
          <p role="status">{matches.length ? matches.length + (matches.length===1 ? " stay" : " stays") : "No matches. Try a higher budget or another destination."}</p>
        </section>
        <div className="app__cards">
          {matches.map((house) => (
            <Card
              key={house.title + house.location}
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