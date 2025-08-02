import React from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./App.css"; // Make sure this exists

import Home from "./pages/Home";
import Product from "./pages/Product";
import Cart from "./pages/Cart";

const App = () => {
  return (
    <div className="App">
      <BrowserRouter>
        <nav className="navbar">
          <h1>Cool Sneaker Store</h1>
          <NavLink to="/" end className="navlink">
            Home
          </NavLink>
          <NavLink to="/product" className="navlink">
            Product
          </NavLink>
          <NavLink to="/cart" className="navlink">
            Cart
          </NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
