import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [e, setE] = useState("");
  const [p, setP] = useState("");
  const nav = useNavigate();

  const lg = async () => {
    if (!e || !p) {
      alert("Please enter email and password");
      return;
    }

    try {
      const r = await axios.post("http://localhost:5000/auth/login", {
        email: e,
        password: p
      });

      localStorage.setItem("user", JSON.stringify(r.data.user));
      localStorage.setItem("token", r.data.token);
      nav("/dashboard");
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="page">
      <div className="box">
        <h2>Login</h2>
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
        <button onClick={lg}>Login</button>
        <p>
          Don&apos;t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;