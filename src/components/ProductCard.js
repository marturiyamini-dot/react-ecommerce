
import { useState } from "react";
import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {

  const [showQuantity, setShowQuantity] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    setShowQuantity(true);
  };

  const handleConfirm = () => {
    onAddToCart(product, quantity);
    setShowQuantity(false);
    setQuantity(1);
  };

  return (
    <div className="product-card">

      <img
        src={product.image.trim()}
        alt={product.name}
        className="product-image"
      />

      <h3>{product.name}</h3>

      <p>Company: {product.company}</p>

      <p>Category: {product.category}</p>

      <h4>
        Price: ₹{product.price.toLocaleString("en-IN")}
      </h4>

      <Link
        to={`/products/${product.id}`}
        className="details-btn"
      >
        View Details
      </Link>

      {!showQuantity ? (

        <button onClick={handleAddToCart}>
          Add to Cart
        </button>

      ) : (

        <div className="quantity-box">

          <h4>Select Quantity</h4>

          <div className="quantity-selector">

            <button
              onClick={() =>
                setQuantity((prev) => Math.max(1, prev - 1))
              }
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={() =>
                setQuantity((prev) => prev + 1)
              }
            >
              +
            </button>

          </div>

          <h4>
            Total: ₹
            {(product.price * quantity).toLocaleString("en-IN")}
          </h4>

          <button onClick={handleConfirm}>
            Confirm Add to Cart
          </button>

        </div>

      )}

    </div>
  );
}

export default ProductCard;
