import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">

<img
  src={product.image}
  alt={product.name}
  className="product-image"
  onError={(e) => {
    e.target.src= "/no-image.png";
  }}
/>      <h3>{product.name}</h3>

      <p>Company: {product.company}</p>
      <p>Category: {product.category}</p>
      <p>Color: {product.color}</p>

      <h4>Price: ₹{product.price.toLocaleString("en-IN")}</h4>

      <Link to={`/products/${product.id}`} className="details-btn">
        View Details
      </Link>

      <button onClick={() => onAddToCart(product, 1)}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;