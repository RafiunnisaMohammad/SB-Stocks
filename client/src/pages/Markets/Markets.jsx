import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Markets.css";
import { useNavigate } from "react-router-dom";

import {
  FaHome,
  FaChartLine,
  FaWallet,
  FaExchangeAlt,
  FaBookmark,
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
  FaSearch,
  FaBell,
  FaFire,
  FaArrowUp,
  FaArrowDown,
  FaBriefcase,
} from "react-icons/fa";

import logo from "../../assets/logo/logo.png";

const Markets = () => {
  const navigate = useNavigate();

  // ===========================
  // STATES
  // ===========================

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedSector, setSelectedSector] = useState("All");

  const [selectedCategory, setSelectedCategory] = useState("All Stocks");

  const [showNotifications, setShowNotifications] = useState(false);

  const [showProfile, setShowProfile] = useState(false);
  const [stocks, setStocks] = useState([]);
  const [dashboardData, setDashboardData] = useState({
  balance: 0,
});

const [userName, setUserName] = useState("");

  useEffect(() => {
  const fetchStocks = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/stocks"
      );

      setStocks(data);
    } catch (error) {
      console.log(error);
    }
  };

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
    } catch (error) {
      console.log(error);
    }
  };

  fetchStocks();
  fetchDashboard();
  fetchProfile();
}, []);

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userInfo");
  navigate("/login");
};

 

  // ===========================
  // SAMPLE NOTIFICATIONS
  // ===========================

  const notifications = [
    "Apple increased 5%",
    "Tesla reached your target",
    "NVIDIA is trending",
    "Portfolio updated",
  ];

  // ===========================
  // SAMPLE STOCK DATA
  // ===========================

  
  // ===========================
  // FILTER LOGIC
  // ===========================

 const filteredStocks = stocks.filter((stock) => {
  // Search
  const matchesSearch =
    stock.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stock.symbol.toLowerCase().includes(searchTerm.toLowerCase());

  // Sector
  const matchesSector =
    selectedSector === "All" || stock.sector === selectedSector;

  // Category
  let matchesCategory = true;

  switch (selectedCategory) {
    case "Top Gainer":
      matchesCategory = stock.currentPrice > stock.previousPrice;
      break;

    case "Top Loser":
      matchesCategory = stock.currentPrice < stock.previousPrice;
      break;

    case "Trending":
      matchesCategory = stock.currentPrice !== stock.previousPrice;
      break;

    default:
      matchesCategory = true;
  }

  return matchesSearch && matchesSector && matchesCategory;
});

  // ===========================
  // START JSX
  // ===========================

  return (
    <div className="Markets">
      {/* ================= SIDEBAR ================= */}

      <div className="sidebar">
        <div>
          <div className="logo">
            <img src={logo} alt="logo" />

            <h2>SB Stocks</h2>
          </div>

          <ul>
            <li onClick={() => navigate("/dashboard")}>
              <FaHome />
              Dashboard
            </li>

            <li className="active">
              <FaChartLine />
              Markets
            </li>

            <li onClick={() => navigate("/portfolio")}>
              <FaBriefcase />
              Portfolio
            </li>

            <li onClick={() => navigate("/transactions")}>
              <FaExchangeAlt />
              Transactions
            </li>

            <li onClick={() => navigate("/watchlist")}>
              <FaBookmark />
              Watchlist
            </li>

            <li onClick={() => navigate("/profile")}>
              <FaUserCircle />
              Profile
            </li>

            <li onClick={() => navigate("/settings")}>
              <FaCog />
              Settings
            </li>
          </ul>
        </div>

        <button className="logoutBtn" onClick={handleLogout}>
  <FaSignOutAlt />
  Logout
</button>
      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="mainContent">
        {/* ========= TOP BAR ========= */}
        <div className="topbar">
          <div className="searchBox">
            <FaSearch className="searchIcon" />

            <input
              type="text"
              placeholder="Search stocks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="topRight">
            <div className="wallet">₹{dashboardData.balance}</div>

            <div className="notification">
              <FaBell
                className="icon"
                onClick={() => setShowNotifications(!showNotifications)}
              />

              {showNotifications && (
                <div className="notificationBox">
                  <h4>Notifications</h4>

                  {notifications.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>
              )}
            </div>

            <div className="profile">
              <FaUserCircle
                className="profileIcon"
                onClick={() => setShowProfile(!showProfile)}
              />

              <span>{userName}</span>
              {showProfile && (
                <div className="profileBox">
                  <p onClick={() => navigate("/profile")}>My Profile</p>

                  <p onClick={() => navigate("/settings")}>Settings</p>

                 <p onClick={handleLogout}>Logout</p>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* ================= PAGE HEADER ================= */}
        <div className="pageHeader">
          <h1>Stock Market</h1>

          <p>Explore, filter and trade stocks using virtual money.</p>
        </div>
        {/* ================= FILTER SECTION ================= */}
        <div className="filterContainer">
          {/* Search */}

          <div className="marketSearch">
            <FaSearch className="searchIcon" />

            <input
              type="text"
              placeholder="Search company or symbol..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Sector Buttons */}

          <div className="sectorButtons">
  {[
    "All",
    "IT",
    "Banking",
    "Pharma",
    "Auto", 
    "FMCG",
  ].map((sector) => (
    <button
      key={sector}
      className={selectedSector === sector ? "active" : ""}
      onClick={() => setSelectedSector(sector)}
    >
      {sector}
    </button>
  ))}
</div>
        </div>
        {/* ================= CATEGORY BUTTONS ================= */}
        <div className="categoryButtons">
          <button
            className={
              selectedCategory === "All Stocks" ? "activeCategory" : ""
            }
            onClick={() => setSelectedCategory("All Stocks")}
          >
            <FaChartLine />
            All Stocks
          </button>

          <button
            className={selectedCategory === "Trending" ? "activeCategory" : ""}
            onClick={() => setSelectedCategory("Trending")}
          >
            <FaFire />
            Trending
          </button>

          <button
            className={
              selectedCategory === "Top Gainer" ? "activeCategory" : ""
            }
            onClick={() => setSelectedCategory("Top Gainer")}
          >
            <FaArrowUp />
            Top Gainers
          </button>

          <button
            className={selectedCategory === "Top Loser" ? "activeCategory" : ""}
            onClick={() => setSelectedCategory("Top Loser")}
          >
            <FaArrowDown />
            Top Losers
          </button>
        </div>
        {/* ================= STOCK GRID START ================= */}
        <div className="stockGrid">
          {filteredStocks.length === 0 ? (
            <div className="noStocks">No stocks found.</div>
          ) : (
            filteredStocks.map((stock) => (
              <div
                key={stock._id}
                className="stockCard"
                onClick={() => navigate(`/StockDetails/${stock.symbol}`)}
              >
                <div className="cardTop">
                  <div className="stockLogo">{stock.symbol[0]}</div>

                  <div
  className={`stockChange ${
    stock.currentPrice >= stock.previousPrice ? "green" : "red"
  }`}
>
  {stock.currentPrice > stock.previousPrice
    ? `▲ +${(
        ((stock.currentPrice - stock.previousPrice) /
          stock.previousPrice) *
        100
      ).toFixed(2)}%`
    : stock.currentPrice < stock.previousPrice
    ? `▼ ${(
        ((stock.previousPrice - stock.currentPrice) /
          stock.previousPrice) *
        100
      ).toFixed(2)}%`
    : "0.00%"}
</div>
                </div>
                <h3 className="companyName">{stock.companyName}</h3>
                <p className="companySymbol">{stock.symbol}</p>
                <>
  <h2 className="stockPrice">₹{stock.currentPrice}</h2>
  <small>Prev: ₹{stock.previousPrice}</small>
</>
                <div className="miniChart">📈</div>
                <div className="cardFooter">
                  <span className="sectorBadge">{stock.sector}</span>

                  <button className="tradeBtn">View</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Markets;
