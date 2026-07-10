import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import logo from "../../assets/logo/logo.png";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* ================= Navbar ================= */}

      <header className="navbar">
        <div className="logo">
          <img src={logo} alt="logo" />

          <h2>
            <span>SBStocks</span>
          </h2>
        </div>

        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/Markets">Markets</a>
          <a href="/portfolio">Portfolio</a>
          <a href="/transactions">Transactions</a>
          <a href="/settings">Settings</a>
        </nav>

        <div className="nav-buttons">
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>

          <button className="signup-btn" onClick={() => navigate("/register")}>
            Get Started
          </button>
        </div>
      </header>

      {/* ================= Hero Section ================= */}

      <section className="hero">
        <div className="hero-left">
          <span className="hero-tag">📈 Learn • Practice • Invest</span>

          <h1>
            Master the <span>Market</span>
            <br />
            with Virtual Money
          </h1>

          <p>
            Practice stock trading without risking real money. Learn investing,
            build your portfolio, and gain confidence before entering the real
            market.
          </p>

          <div className="hero-buttons">
            <button className="start-btn" onClick={() => navigate("/register")}>
              Start Trading
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <h2>50K+</h2>
              <p>Users</p>
            </div>

            <div className="stat-card">
              <h2>500+</h2>
              <p>Stocks</p>
            </div>

            <div className="stat-card">
              <h2>₹10L</h2>
              <p>Virtual Balance</p>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="dashboard-card">
            <h3>Portfolio</h3>

            <h1>₹10,24,580</h1>

            <span className="profit">+12.6%</span>

            <div className="chart-placeholder">📊 Live Market Chart</div>

            <div className="stock-list">
              <div className="stock-item">
                <span>Apple</span>
                <span className="green">+5.2%</span>
              </div>

              <div className="stock-item">
                <span>Tesla</span>
                <span className="green">+3.9%</span>
              </div>

              <div className="stock-item">
                <span>Reliance</span>
                <span className="red">-1.3%</span>
              </div>

              <div className="stock-item">
                <span>Infosys</span>
                <span className="green">+2.1%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Features ================= */}

      <section className="features">
        <div className="section-title">
          <h2>Everything You Need to Trade with Confidence</h2>

          <p>
            Powerful tools to help you learn investing and practice stock
            trading without risking real money.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">💰</div>

            <h3>Virtual Trading</h3>

            <p>Practice buying and selling stocks using virtual money.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📈</div>

            <h3>Live Market Data</h3>

            <p>Monitor market movements with real-time stock prices.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>

            <h3>Portfolio Tracking</h3>

            <p>Track profits, losses, and overall portfolio performance.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎓</div>

            <h3>Learning Center</h3>

            <p>Learn investing through tutorials and market insights.</p>
          </div>
        </div>
      </section>

      {/* ================= Top Gainers ================= */}

      <section className="gainers">
        <div className="section-title">
          <h2>Top Gainers Today</h2>

          <p>Best performing stocks in today's market.</p>
        </div>

        <div className="gainers-grid">
          <div className="gainer-card">
            <h3>Apple</h3>

            <p>NASDAQ</p>

            <h2>$212.54</h2>

            <span className="green">+5.42%</span>

            <button>View Stock</button>
          </div>

          <div className="gainer-card">
            <h3>Tesla</h3>

            <p>NASDAQ</p>

            <h2>$186.31</h2>

            <span className="green">+4.10%</span>

            <button>View Stock</button>
          </div>

          <div className="gainer-card">
            <h3>Reliance</h3>

            <p>NSE</p>

            <h2>₹2,925</h2>

            <span className="green">+3.88%</span>

            <button>View Stock</button>
          </div>
        </div>
      </section>

      {/* ================= Testimonials ================= */}

      <section className="testimonials">
        <div className="section-title">
          <h2>Loved by New Investors</h2>

          <p>See what our users say about StockSim.</p>
        </div>

        <div className="testimonial-grid">
          <div className="testimonial-card">
            <h4>⭐⭐⭐⭐⭐</h4>

            <p>
              "This platform helped me understand the stock market before
              investing my real money."
            </p>

            <h5>- Rahul</h5>
          </div>

          <div className="testimonial-card">
            <h4>⭐⭐⭐⭐⭐</h4>

            <p>
              "Beautiful interface, easy to use, and perfect for beginners."
            </p>

            <h5>- Priya</h5>
          </div>

          <div className="testimonial-card">
            <h4>⭐⭐⭐⭐⭐</h4>

            <p>"The portfolio tracker and market simulator are excellent."</p>

            <h5>- Arjun</h5>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}

      <section className="cta">
        <div className="cta-box">
          <h2>Ready to Build Your Portfolio?</h2>

          <p>Join thousands of learners practicing stock trading every day.</p>

          <button onClick={() => navigate("/register")}>
            Create Free Account
          </button>
        </div>
      </section>

      {/* ================= Footer ================= */}

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-about">
            <h2>SB StockS</h2>

            <p>
              Learn investing with virtual money and gain confidence before
              entering the real stock market.
            </p>
          </div>

          <div className="footer-links">
            <div>
              <h4>Company</h4>

              <a href="/">Home</a>
              <a href="/">About</a>
              <a href="/">Contact</a>
            </div>

            <div>
              <h4>Products</h4>

              <a href="/">Market</a>
              <a href="/">Portfolio</a>
              <a href="/">Dashboard</a>
            </div>

            <div>
              <h4>Support</h4>

              <a href="/">Help Center</a>
              <a href="/">Privacy Policy</a>
              <a href="/">Terms</a>
            </div>
          </div>
        </div>

        <hr />

        <div className="copyright">© 2026 StockSim. All Rights Reserved.</div>
      </footer>
    </div>
  );
};

export default Home;
