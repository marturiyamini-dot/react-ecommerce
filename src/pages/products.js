
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Products({ onAddToCart }) {
  return (
    <div className="container">
      <h1>Our Products</h1>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;
