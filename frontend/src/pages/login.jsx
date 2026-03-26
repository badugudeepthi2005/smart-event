import { useState } from "react";
import API from "../services/api";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/api/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.user.role === "admin") {
        window.location.href = "/admin";
      } else {
        window.location.href = "/events";
      }

    } catch (err) {
      alert("Login Failed");
      console.log(err);
    }
  };

  return (
    <div className="login-page">

      <h1 className="app-title">🎓 Smart Campus</h1>
      <p className="subtitle">Explore & Manage Campus Events Easily</p>

      <div className="glass login-box">

        <input
          placeholder="Email ID"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>LOGIN</button>

        <p>
          Don't have an account?{" "}
          <span
            onClick={() => window.location.href = "/register"}
            style={{ color: "#00d4ff", cursor: "pointer" }}
          >
            Register
          </span>
        </p>

      </div>

    </div>
  );
}

export default Login;