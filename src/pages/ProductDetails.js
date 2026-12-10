
import { useParams, Link } from "react-router-dom";
import products from "../data/products";

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="container">
      <div className="product-details">

        <img src={product.image} alt={product.name} />

        <div className="details-info">
          <h1>{product.name}</h1>

          <p>Company: {product.company}</p>
          <p>Category: {product.category}</p>
          <p>Color: {product.color}</p>
          <p>Description: {product.description}</p>

          <h2>
            Price: ₹{product.price.toLocaleString("en-IN")}
          </h2>

          <button onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>

          <br /><br />

          <Link to="/products">Back to Products</Link>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;
