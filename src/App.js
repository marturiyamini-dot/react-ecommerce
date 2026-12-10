
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Products from "./pages/products";
import ProductDetails from "./pages/ProductDetails";

import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (product, quantity) => {
    setCartCount((prev) => prev + quantity);

    alert(product.name + " added to cart!");
  };

  return (
    <div>
      <Navbar cartCount={cartCount} />

      <Routes>
        <Route
          path="/"
          element={
            <Products onAddToCart={handleAddToCart} />
          }
        />

        <Route
          path="/products"
          element={
            <Products onAddToCart={handleAddToCart} />
          }
        />

        <Route
          path="/products/:id"
          element={
            <ProductDetails onAddToCart={handleAddToCart} />
          }
        />

        <Route
          path="/cart"
          element={
            <div className="container">
              <h1>Shopping Cart</h1>
              <h3>Total Items: {cartCount}</h3>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
