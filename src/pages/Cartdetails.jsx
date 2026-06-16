import { useCart } from "../context/cartcontext";
import { useNavigate } from "react-router-dom";

function Cartdetails() {
  const { cart, totalPrice, removeFromCart } = useCart();
  const navigate = useNavigate();

  const handleConfirm = () => {
    cart.forEach(item => removeFromCart(item.id));
    alert("Order placed successfully!");
    navigate("/");
  };

  if (cart.length === 0) {
    return (
      <div className="page-container">
        <div className="cart-container">
          <h2>Checkout</h2>
          <p className="cart-empty">Your cart is empty.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="cart-container">
        <h2>Cartdetails</h2>

        {cart.map(item => (
          <div className="cart-item" key={item.id}>
            <div className="cart-item-info">
              <img src={item.image} />
              <p>{item.title}</p>
            </div>
            <p>${item.price}</p>
          </div>
        ))}

        <div className="cart-total">Total: ${totalPrice.toFixed(2)}</div>

        <button className="checkout-btn" onClick={handleConfirm}>Confirm Order</button>
      </div>
    </div>
  );
}

export default Cartdetails;