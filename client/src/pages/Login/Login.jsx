import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);
    setError("");

    const { data } = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    localStorage.setItem("userInfo", JSON.stringify(data));
    localStorage.setItem("token", data.token);

    alert("Login Successful!");

    navigate("/dashboard");

  } catch (err) {
    setError(
      err.response?.data?.message || "Login failed"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="login-page">
      {/* Left Side */}

      <div className="login-left">
        <div className="brand">
          <h2>SB Stocks</h2>
        </div>

        <div className="login-box">
          <h1>Welcome Back</h1>

          <p>Sign in to continue trading on SB Stocks.</p>
          {error && (
  <p style={{ color: "red", marginBottom: "10px" }}>
    {error}
  </p>
)}

          <form onSubmit={handleLogin}>
            <label htmlFor="email">Email</label>

            <input
  type="email"
  placeholder="you@example.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>

            <label htmlFor="password">Password</label>

            <input
  type="password"
  placeholder="••••••••"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
/>

            <div className="login-options">
              <label className="remember">
                <input type="checkbox" /> Remember me
              </label>

              <Link to="/forgot-password" className="forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button
  className="login-btn"
  type="submit"
  disabled={loading}
>
  {loading ? "Logging in..." : "Login"}
</button>
          </form>

          <div className="divider">
            <span>OR CONTINUE WITH</span>
          </div>

          <div className="social-buttons">
            <button className="google-btn">Google</button>

            <button className="apple-btn">Apple</button>
          </div>

          <div className="register-link">
            Don't have an account?
            <Link to="/register">Register</Link>
          </div>
        </div>
      </div>

      {/* Right Side */}

      <div className="login-right">
        <div className="overlay">
          <h1>
            Trade smarter.
            <br />
            Risk nothing.
          </h1>

          <p>
            Practice with $100,000 in virtual cash and master the stock market
            before investing real money.
          </p>

          <div className="features">
            <div className="feature">
              ✅ Real-market style charts & live data
            </div>

            <div className="feature">✅ Track portfolio profit & loss</div>

            <div className="feature">✅ 100% risk-free virtual trading</div>
          </div>

          <div className="portfolio-card">
            <span>Sample Portfolio</span>

            <h2>$128,940.75</h2>

            <p>▲ +12.4% all-time returns</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
