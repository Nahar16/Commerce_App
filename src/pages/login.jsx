import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/Authcontext";

function Login() {
    const [email, setEmail] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        login(email);
        alert("Login Successful");
        navigate("/");
    };

    return (
        <div className="auth-page">
            <form onSubmit={handleSubmit}>
                <h2>Login Page</h2>
                <input
                    type="email"
                    placeholder="write your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit">Login</button>
                
            </form>
        </div>
    );
}

export default Login;