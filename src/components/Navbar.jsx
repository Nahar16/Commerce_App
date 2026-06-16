import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/cartcontext";
import { useAuth } from "../context/Authcontext";

function Navbar() {
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      backgroundColor: "#1a1a2e",
      flexWrap: "wrap",
      gap: "10px"
    }}>
      {/* Left side */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/" style={{ color: "#fff", fontWeight: "600", fontSize: "18px" }}>
          🛍️ CommerceApp
        </Link>
        <Link to="/" style={{ color: "#fff" }}>Home</Link>
        <Link to="/products" style={{ color: "#fff" }}>Products</Link>
      </div>

      {/* Right side */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
         <Link to="/cart" style={{ color: "#fff" }}>
              🛒 Cart ({cart.length})
            </Link>
        {user ? (
          <>
           
            <span style={{ color: "#4cc9f0" }}>👤 {user.name}</span>
            <button
              onClick={handleLogout}
              style={{
                background: "transparent",
                border: "1px solid #fff",
                color: "#fff",
                padding: "6px 14px",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/register"
            style={{
              color: "#fff",
              backgroundColor: "#4361ee",
              padding: "7px 16px",
              borderRadius: "4px",
              fontWeight: "500"
            }}
          >
            Sign Up
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;