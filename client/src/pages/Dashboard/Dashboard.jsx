import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo/logo.png";
import {
  FaBell,
  FaUserCircle,
  FaSearch,
  FaWallet,
  FaChartLine,
  FaHome,
  FaBriefcase,
  FaExchangeAlt,
  FaBookmark,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const Dashboard = () => {
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
const [showProfile, setShowProfile] = useState(false);
const [userName, setUserName] = useState("");
  const [dashboardData, setDashboardData] = useState({
  balance: 0,
  portfolioValue: 0,
  totalHoldings: 0,
  totalTransactions: 0,
});

const fetchProfile = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.get(
      "http://localhost:5000/api/auth/profile",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setUserName(data.name);
  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {
  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        "http://localhost:5000/api/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDashboardData(data);
    } catch (error) {
      console.log(error);
    }
  };

  fetchDashboard();
  fetchProfile();
}, []);

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userInfo");

  navigate("/login");
};

  const notifications = [
  "Apple stock increased 5%",
  "Tesla reached your target",
  "Portfolio updated",
  `Welcome back, ${userName || "User"}!`,
];

  return (
    <div className="dashboard">
      {/* ================= SIDEBAR ================= */}

      <div className="sidebar">
        <div className="logo">
          <img src={logo} alt="Logo" />
          <h2>SB Stocks</h2>
        </div>

        <ul>
          <li className="active">
            <FaHome />
            Dashboard
          </li>

          <li
            role="button"
            tabIndex={0}
            onClick={() => navigate("/Markets")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") navigate("/Markets");
            }}
          >
            <FaChartLine />
            Markets
          </li>

          <li
            role="button"
            tabIndex={0}
            onClick={() => navigate("/portfolio")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") navigate("/portfolio");
            }}
          >
            <FaBriefcase />
            Portfolio
          </li>

          <li
            role="button"
            tabIndex={0}
            onClick={() => navigate("/transactions")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") navigate("/transactions");
            }}
          >
            <FaExchangeAlt />
            Transactions
          </li>

          <li
            role="button"
            tabIndex={0}
            onClick={() => navigate("/watchlist")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") navigate("/watchlist");
            }}
          >
            <FaBookmark />
            Watchlist
          </li>

          <li
            role="button"
            tabIndex={0}
            onClick={() => navigate("/profile")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") navigate("/profile");
            }}
          >
            <FaUserCircle />
            Profile
          </li>

          <li
            role="button"
            tabIndex={0}
            onClick={() => navigate("/settings")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") navigate("/settings");
            }}
          >
            <FaCog />
            Settings
          </li>
        </ul>

        <button className="logoutBtn" onClick={handleLogout}>
  <FaSignOutAlt />
  Logout
</button>
      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="mainContent">
        {/* ================= NAVBAR ================= */}
        <div className="topbar">
          <div className="searchBox">
            <FaSearch className="searchIcon" />

            <input type="text" placeholder="Search stocks, symbols..." />
          </div>

          <div className="topRight">
            <div className="wallet">
              <FaWallet />

              <span>
  ₹{Number(dashboardData.balance || 0).toLocaleString()}
</span>
            </div>

            {/* Notification */}

            <div className="iconBox">
              <FaBell
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfile(false);
                }}
              />

              {showNotifications && (
                <div className="notificationPopup">
                  <h4>Notifications</h4>

                  {notifications.map((item, index) => (
                    <div key={index} className="notificationItem">
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Profile */}

            <div className="iconBox">
              <FaUserCircle
                onClick={() => {
                  setShowProfile(!showProfile);
                  setShowNotifications(false);
                }}
              />

              {showProfile && (
                <div className="profilePopup">
                  <h4>{userName}</h4>

                  <button onClick={() => navigate("/profile")}>
                    My Profile
                  </button>

                  <button onClick={() => navigate("/settings")}>
                    Settings
                  </button>

                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* ================= WELCOME ================= */}
        <div className="welcome">
  <h1>Welcome back, {userName || "User"} 👋</h1>
  <p>Here's how your virtual portfolio is doing today.</p>
</div>
        {/* ================= SUMMARY CARDS ================= */}
        <div className="summaryCards">
          <div className="card">
            <p>Virtual Wallet</p>

            <h2>₹{Number(dashboardData.balance || 0).toLocaleString()}</h2>

            <span>Available Cash</span>
          </div>

          <div className="card">
            <p>Portfolio Value</p>

            <h2>₹{Number(dashboardData.portfolioValue || 0).toLocaleString()}</h2>

            <span>Invested Value</span>
          </div>

          <div className="card">
            <p>Total Holdings</p>

<h2>{dashboardData.totalHoldings}</h2>

<span>Stocks Owned</span>
          </div>

          <div className="card">
            <p>Total Transactions</p>

<h2>{dashboardData.totalTransactions}</h2>

<span>Completed Trades</span>
          </div>
        </div>
        {/* ================= PORTFOLIO PERFORMANCE ================= */}
        <div className="dashboardRow">
          <div className="graphSection">
            <div className="sectionHeader">
              <h2>Portfolio Performance</h2>
            </div>

            {/* Replace with Chart Component later */}

            <div className="graphContainer">
              <img
                src="https://quickchart.io/chart?c={type:'line',data:{labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],datasets:[{label:'Portfolio',data:[120,140,135,170,165,190,210]}]}}"
                alt="graph"
                className="graphImage"
              />
            </div>
          </div>

          {/* ================= MARKET OVERVIEW ================= */}

          <div className="marketOverview">
            <div className="sectionHeader">
              <h2>Market Overview</h2>

              <button className="viewBtn" onClick={() => navigate("/Markets")}>
                All
              </button>
            </div>

            <div className="marketItem">
              <span>Apple</span>

              <span className="green">+2.41%</span>
            </div>

            <div className="marketItem">
              <span>Tesla</span>

              <span className="red">-1.22%</span>
            </div>

            <div className="marketItem">
              <span>Amazon</span>

              <span className="green">+3.10%</span>
            </div>

            <div className="marketItem">
              <span>Microsoft</span>

              <span className="green">+1.88%</span>
            </div>
          </div>
        </div>
        {/* ================= RECENT TRANSACTIONS ================= */}
        <div className="tableSection">
          <div className="sectionHeader">
            <h2>Recent Transactions</h2>

            <button
              className="viewBtn"
              onClick={() => navigate("/transactions")}
            >
              View All
            </button>
          </div>

          <table>
            <thead>
              <tr>
                <th>Stock</th>

                <th>Type</th>

                <th>Quantity</th>

                <th>Price</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>AAPL</td>

                <td>Buy</td>

                <td>10</td>

                <td>$186</td>
              </tr>

              <tr>
                <td>TSLA</td>

                <td>Sell</td>

                <td>5</td>

                <td>$255</td>
              </tr>

              <tr>
                <td>MSFT</td>

                <td>Buy</td>

                <td>15</td>

                <td>$338</td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* ================= WATCHLIST ================= */}
        <div className="watchlistSection">
          <div className="sectionHeader">
            <h2>Watchlist</h2>

            <button className="viewBtn" onClick={() => navigate("/watchlist")}>
              Edit
            </button>
          </div>

          <div className="watchlistCards">
            <div className="watchCard">
              <h3>NVIDIA</h3>

              <p className="green">+4.22%</p>
            </div>

            <div className="watchCard">
              <h3>Netflix</h3>

              <p className="red">-0.85%</p>
            </div>

            <div className="watchCard">
              <h3>Google</h3>

              <p className="green">+1.64%</p>
            </div>
          </div>
        </div>
        {/* ================= PORTFOLIO HOLDINGS ================= */}
        <div className="holdingSection">
          <div className="sectionHeader">
            <h2>Portfolio Holdings</h2>
          </div>

          <div className="holdingCards">
            <div className="holdingCard">
              <h3>Apple</h3>

              <p>45 Shares</p>

              <h4>$8,420</h4>
            </div>

            <div className="holdingCard">
              <h3>Tesla</h3>

              <p>18 Shares</p>

              <h4>$5,910</h4>
            </div>

            <div className="holdingCard">
              <h3>Microsoft</h3>

              <p>32 Shares</p>

              <h4>$10,260</h4>
            </div>

            <div className="holdingCard">
              <h3>Amazon</h3>

              <p>15 Shares</p>

              <h4>$4,880</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
