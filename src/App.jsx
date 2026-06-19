import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <div className="container">
      <header className="navbar">
  <h1 className="brand">Fake Store</h1>

  <input
    type="text"
    placeholder="Search products..."
    className="search-bar"
  />

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="filter"
  >
    {categories.map((cat, index) => (
      <option key={index} value={cat}>
        {cat}
      </option>
    ))}
    </select>
    </header>

      <div className="products-grid">
        {filteredProducts.map((item) => (
          <div className="product-card" key={item.id}>
            <div className="image-container">
              <img src={item.image} alt={item.title} />
            </div>

            <h3 className="title">{item.title}</h3>

            <p className="category">{item.category}</p>

            <div className="price-row">
              <span className="price">${item.price}</span>
              <span className="rating">
                ⭐ {item.rating.rate}
              </span>
            </div>

            <p className="reviews">
              {item.rating.count} Reviews
            </p>

            <p className="description">
              {item.description}
            </p>

            <button className="cart-btn">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;