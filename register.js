import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [n, setN] = useState("");
  const [e, setE] = useState("");
  const [p, setP] = useState("");
  const nav = useNavigate();

  const rg = async () => {
    if (!n || !e || !p) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/auth/register", {
        name: n,
        email: e,
        password: p
      });

      alert("Registered successfully");
      nav("/");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="page">
      <div className="box">
        <h2>Register</h2>
        <input
          type="text"
          placeholder="Name"
          value={n}
          onChange={(x) => setN(x.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={e}
          onChange={(x) => setE(x.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={p}
          onChange={(x) => setP(x.target.value)}
        />
        <button onClick={rg}>Register</button>
        <p>
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;