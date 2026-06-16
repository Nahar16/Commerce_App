import { useState } from "react";
import { useCart } from "../context/cartcontext";
import { useAuth } from "../context/Authcontext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, totalPrice, removeFromCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    paymentMethod: "cash",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleConfirm = (e) => {
    e.preventDefault();

    if (!user) {
      alert("You must be logged in to place an order.");
      navigate("/login");
      return;
    }

    const { fullName, email, phone, address, city, zipCode } = formData;
    if (!fullName.trim() || !email.trim() || !phone.trim() || !address.trim() || !city.trim() || !zipCode.trim()) {
      setError("All fields are required.");
      return;
    }

    setError("");
    cart.forEach(item => removeFromCart(item.id));
    setOrderPlaced(true);
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="page-container">
        <div className="cart-container">
          <h2>Checkout</h2>
          <p className="cart-empty">Your cart is empty.</p>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="page-container">
        <div className="order-success">
          <h2>✅ Order Placed Successfully!</h2>
          <p>Thank you, {formData.fullName}! Your order is on its way.</p>
          <button className="checkout-btn" onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>Checkout</h2>

      <div className="checkout-wrapper">

        {/* Left — Shipping form */}
        <form className="checkout-form" onSubmit={handleConfirm}>
          <h3>Shipping Details</h3>

          {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

          <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
          <input type="text" name="address" placeholder="Street Address" value={formData.address} onChange={handleChange} required />
          <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} required />
          <input type="text" name="zipCode" placeholder="ZIP / Postal Code" value={formData.zipCode} onChange={handleChange} required />

          <h3>Payment Method</h3>
          <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
            <option value="cash">Cash on Delivery</option>
            <option value="card">Credit / Debit Card</option>
            <option value="bkash">bKash</option>
            <option value="nagad">Nagad</option>
          </select>

          <button type="submit" className="checkout-btn">Confirm Order</button>
        </form>

        {/* Right — Order summary */}
        <div className="order-summary">
          <h3>Order Summary</h3>
          {cart.map(item => (
            <div className="order-summary-item" key={item.id}>
              <p>{item.title}</p>
              <span>${item.price}</span>
            </div>
          ))}
          <div className="cart-total">Total: ${totalPrice.toFixed(2)}</div>
        </div>

      </div>
    </div>
  );
}

export default Checkout;