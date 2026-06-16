import { Link } from "react-router-dom";
import { useCart } from "../context/cartcontext";

function Cart() {
  const { cart, removeFromCart, removeOneFromCart, addToCart, totalPrice } = useCart();

  // Group same products together
  const groupedCart = cart.reduce((acc, item) => {
    const existing = acc.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);

  return (
    <div className="page-container">
      <div className="cart-container">
        <h2>Cart Items</h2>

        {groupedCart.length === 0 ? (
          <p className="cart-empty">Your cart is empty</p>
        ) : (
          <>
            {groupedCart.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-info">
                  <img src={item.image} width="50" />
                  <p>{item.title}</p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <button
                    onClick={() => removeOneFromCart(item.id)}
                    style={{
                      padding: "4px 10px",
                      fontSize: "18px",
                      backgroundColor: "#eee",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      cursor: "pointer"
                    }}
                  >
                    −
                  </button>

                  <span style={{ fontWeight: "600", minWidth: "20px", textAlign: "center" }}>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => addToCart(item)}
                    style={{
                      padding: "4px 10px",
                      fontSize: "18px",
                      backgroundColor: "#eee",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      cursor: "pointer"
                    }}
                  >
                    +
                  </button>

                  <span style={{ minWidth: "60px", textAlign: "right" }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      backgroundColor: "#e63946",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      padding: "6px 12px",
                      cursor: "pointer"
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="cart-total">Total Price: ${totalPrice.toFixed(2)}</div>

            <Link
              to="/checkout"
              style={{
                display: "inline-block",
                padding: "12px 28px",
                backgroundColor: "#4361ee",
                color: "#fff",
                borderRadius: "4px",
                textDecoration: "none",
                fontWeight: "500",
                marginTop: "20px"
              }}
            >
              Place Order
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;