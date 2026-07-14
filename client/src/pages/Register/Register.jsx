import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
function Register() {
  const navigate = useNavigate();

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

  const handleRegister = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  try {
    setLoading(true);
    setError("");

    await axios.post(
      "http://localhost:5000/api/auth/register",
      {
        name,
        email,
        password,
      }
    );

    alert("Registration Successful!");

    navigate("/login");

  } catch (err) {
    setError(
      err.response?.data?.message || "Registration failed"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="register-page">
      {/* Left Side */}

      <div className="register-left">
        <div className="brand">
          <h2>SB Stocks</h2>
        </div>

        <div className="register-box">
          <h1>Create your account</h1>

          <p>Start with $100,000 in virtual cash — free forever.</p>
          {error && (
  <p style={{ color: "red", marginBottom: "10px" }}>
    {error}
  </p>
)}

          <form onSubmit={handleRegister}>
            <label>Full Name</label>

            <input
  type="text"
  placeholder="Sam Blake"
  value={name}
  onChange={(e) => setName(e.target.value)}
  required
/>

            <label>Email</label>

            <input
  type="email"
  placeholder="you@gmail.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>

            <label>Password</label>

            <input
  type="password"
  placeholder="••••••••"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
/>

            <label>Confirm Password</label>

            <input
  type="password"
  placeholder="••••••••"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
  required
/>

            <div className="terms">
              <input type="checkbox" required />

              <span>
                I agree to the Terms of Service and understand this is a virtual
                trading platform.
              </span>
            </div>

            <button
  className="register-btn"
  type="submit"
  disabled={loading}
>
  {loading ? "Creating..." : "Create Account"}
</button>
          </form>

          <div className="divider">
            <span>OR SIGN UP WITH</span>
          </div>

          <div className="social-buttons">
            <button className="google-btn">Google</button>

            <button className="apple-btn">Apple</button>
          </div>

          <div className="login-link">
            Already have an account?
            <Link to="/login">Login</Link>
          </div>
        </div>
      </div>

      {/* Right Side */}

      <div className="register-right">
        <div className="overlay">
          <h1>
            Trade smarter.
            <br />
            Risk nothing.
          </h1>

          <p>
            Practice with $100,000 in virtual cash and master the US stock
            market before investing real money.
          </p>

          <div className="features">
            <div className="feature">✅ Real-market style charts & data</div>

            <div className="feature">✅ Track portfolio profit & loss</div>

            <div className="feature">✅ 100% risk-free virtual sandbox</div>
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

export default Register;
