import { Link } from "react-router-dom";
import { useCart } from "../context/cartcontext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} width="100" alt={product.title} />
        <h4>{product.title}</h4>
      </Link>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;