
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();

  const product = products.find(
    (item) => String(item.id) === id
  );

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container">
        <h1>Product Not Found</h1>
        <p>The product you are looking for does not exist.</p>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="details-container">
      <h1>{product.name}</h1>

      <img
        src={product.image}
        alt={product.name}
        className="details-image"
      />

      <h2>{product.name}</h2>

      <h3>
        Price: ₹{product.price.toLocaleString("en-IN")}
      </h3>

      <p>Category: {product.category}</p>

      <p>
        Description: {product.description || "No description available."}
      </p>

      <div className="quantity">
        <h3>Quantity:</h3>

        <button
          onClick={() =>
            setQuantity((prev) => Math.max(1, prev - 1))
          }
        >
          -
        </button>

        <span>{quantity}</span>

        <button
          onClick={() => setQuantity((prev) => prev + 1)}
        >
          +
        </button>
      </div>

      <button
        className="add-cart-btn"
        onClick={() => onAddToCart(product, quantity)}
      >
        Add to Cart
      </button>

      <br />
      <br />

      <Link to="/products">Back to Products</Link>
    </div>
  );
}

export default ProductDetails;
