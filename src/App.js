
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Products from "./pages/products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";

import "./App.css";

function App() {
  const [cartItems, setCartItems] = useState([]);

  // Calculate total cart quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate total cart price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Add product to cart
  const handleAddToCart = (product, quantity) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [...prev, { ...product, quantity }];
    });

    alert(product.name + " added to cart!");
  };

  return (
    <div>

      {/* NAVBAR */}
      <Navbar cartCount={cartCount} />

      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <Products onAddToCart={handleAddToCart} />
          }
        />

        {/* PRODUCTS PAGE */}
        <Route
          path="/products"
          element={
            <Products onAddToCart={handleAddToCart} />
          }
        />

        {/* PRODUCT DETAILS PAGE */}
        <Route
          path="/products/:id"
          element={
            <ProductDetails
              onAddToCart={handleAddToCart}
            />
          }
        />

        {/* SHOPPING CART PAGE */}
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

                    <div
                      className="product-card"
                      key={item.id}
                    >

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
                        Price: ₹
                        {item.price.toLocaleString("en-IN")}
                      </h4>

                      <h4>
                        Subtotal: ₹
                        {(item.price * item.quantity).toLocaleString("en-IN")}
                      </h4>

                    </div>

                  ))}

                </div>

              )}

              <h2>
                Total Items: {cartCount}
              </h2>

              <h2>
                Total Price: ₹
                {totalPrice.toLocaleString("en-IN")}
              </h2>

            </div>
          }
        />

        {/* LOGIN PAGE */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* REGISTER PAGE */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* PAGE NOT FOUND */}
        <Route
          path="*"
          element={
            <div className="not-found">
              <h1>404 - Page Not Found</h1>
              <p>The page you are looking for does not exist.</p>
            </div>
          }
        />

      </Routes>

    </div>
  );
}

export default App;
