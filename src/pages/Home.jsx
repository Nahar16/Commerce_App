import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page-container">
      <div className="home-hero">
        <h1>Welcome to Commerce App</h1>
        <p>Browse our products and start shopping!</p>
        <Link to="/products" className="btn-primary">Shop Now</Link>
      </div>
    </div>
  );
}

export default Home;