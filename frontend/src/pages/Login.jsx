import { useState } from "react";
import { loginUser } from "../services/authService";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function Login() {
     const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

  e.preventDefault();
    console.log("Login button clicked");
  try {

    const data = await loginUser({ email, password });
         console.log("Response:", data); 
    // save token
    localStorage.setItem("token", data.token);

    alert("Login Successful");

    // redirect to dashboard
    navigate("/dashboard");

  } catch (error) {
     console.log("Login error:", error);
    alert("Login Failed");

  }

};
  return (

    <div className="login-container">

      <div className="login-card">

        <h2>Career Advisor Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>
          <p>
            Don't have an account? <Link to="/register">Create Account</Link>
          </p>  

        </form>

      </div>

    </div>

  );
}

export default Login;