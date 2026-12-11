
import { useParams, Link } from "react-router-dom";
import products from "../data/products";

function ProductDetails({ onAddToCart }) {

  // Get product ID from URL
  const { id } = useParams();

  // Find selected product
  const product = products.find(
    (item) => item.id === Number(id)
  );

  // Handle invalid product
  if (!product) {
    return (
      <div className="not-found">
        <h2>Product Not Found</h2>

        <p>
          The product you are looking for does not exist.
        </p>

        <Link to="/products">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="product-details">

      {/* PRODUCT IMAGE */}
      <img
        src={product.image.trim()}
        alt={product.name}
      />

      <div>

        {/* PRODUCT NAME */}
        <h1>{product.name}</h1>

        {/* COMPANY */}
        <h3>Company: {product.company}</h3>

        {/* PRICE */}
        <h2>
          Price: ₹{product.price.toLocaleString("en-IN")}
        </h2>

        {/* CATEGORY */}
        <p>Category: {product.category}</p>

        {/* COLOR */}
        <p>Color: {product.color}</p>

        {/* DESCRIPTION */}
        <p>{product.description}</p>

        {/* ADD TO CART */}
        <button
          className="add-cart-btn"
          onClick={() => onAddToCart(product, 1)}
        >
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductDetails;
