import React from "react";
import { Link } from "react-router-dom";
import "./Product.css";

const products = [
  {
    id: 1,
    name: "Red Sneakers",
    description: "Comfortable sneakers.",
    image: "https://via.placeholder.com/200x150?text=Red+Sneakers",
  },
  {
    id: 2,
    name: "Blue Sneakers",
    description: "Cool Blue sneakers wow",
    image: "https://via.placeholder.com/200x150?text=Blue+Backpack",
  },
  {
    id: 3,
    name: "Green Sneakers",
    description: "Green cool sneakers very cool",
    image: "https://via.placeholder.com/200x150?text=Smart+Watch",
  },
];

const Product = () => {
  return (
    <div className="product-page">
      <h2>Product List</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <Link to={`/product/${product.id}`}>
              <button className="view-button">View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
