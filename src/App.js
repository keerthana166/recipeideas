import { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);

  const recipes = [
    { name: "Idli", type: "Tiffin", price: "₹30" },
    { name: "Dosa", type: "Tiffin", price: "₹40" },
    { name: "Upma", type: "Tiffin", price: "₹25" },
    { name: "Sambar", type: "Curry", price: "₹50" },
    { name: "Chicken Curry", type: "Curry", price: "₹120" },
    { name: "Paneer Butter Masala", type: "Curry", price: "₹150" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const found = recipes.find(
      (item) => item.name.toLowerCase() === query.toLowerCase()
    );
    setResult(found || "not-found");
  };

  return (
    <div className="container">
      <h1>🍴 Tiffins & Curries</h1>

      {/* Search Bar */}
      <form className="search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search recipe..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="recipes">
        {result === "not-found" && <p>No recipe found</p>}

        {result && result !== "not-found" && (
          <div className="card">
            <h3>{result.name}</h3>
            <p>Type: {result.type}</p>
            <p>Price: <strong>{result.price}</strong></p>
          </div>
        )}
      </div>
    </div>
  );
}
