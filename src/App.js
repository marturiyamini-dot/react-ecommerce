
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Products from "./pages/products";
import ProductDetails from "./pages/ProductDetails";

import "./App.css";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product, quantity) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prev, { ...product, quantity }];
    });

    alert(product.name + " added to cart!");
  };

  return (
    <div>
      <Navbar
        cartCount={cartItems.reduce((total, item) => total + item.quantity, 0)}
      />

      <Routes>
        <Route
          path="/"
          element={<Products onAddToCart={handleAddToCart} />}
        />

        <Route
          path="/products"
          element={<Products onAddToCart={handleAddToCart} />}
        />

        <Route
          path="/products/:id"
          element={<ProductDetails onAddToCart={handleAddToCart} />}
        />

        <Route
          path="/cart"
          element={
            <div className="container">
              <h1>Shopping Cart</h1>

              {cartItems.length === 0 ? (
                <h3>Your cart is empty</h3>
              ) : (
                <div className="product-list">
                  {cartItems.map((item) => (
                    <div className="product-card" key={item.id}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="product-image"
                      />

                      <h3>{item.name}</h3>
                      <p>Company: {item.company}</p>
                      <p>Category: {item.category}</p>
                      <p>Color: {item.color}</p>
                      <p>Quantity: {item.quantity}</p>

                      <h4>
                        Price: ₹{item.price.toLocaleString("en-IN")}
                      </h4>

                      <h4>
                        Subtotal: ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </h4>
                    </div>
                  ))}
                </div>
              )}

              <h2>
                Total Items: {cartItems.reduce((total, item) => total + item.quantity, 0)}
              </h2>

              <h2>
                Total Price: ₹{cartItems.reduce(
                  (total, item) => total + item.price * item.quantity,
                  0
                ).toLocaleString("en-IN")}
              </h2>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
