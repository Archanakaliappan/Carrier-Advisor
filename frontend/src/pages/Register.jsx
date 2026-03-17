import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";
import { registerUser } from "../services/authService";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {

  e.preventDefault();

  try {

    await registerUser({ name, email, password });

    alert("Registration Successful");

  } catch (error) {

    alert("Registration Failed");

  }

};

  return (

    <div className="register-container">

      <div className="register-box">

        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button type="submit">
            Register
          </button>
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>  

        </form>

      </div>

    </div>

  );
}

export default Register;