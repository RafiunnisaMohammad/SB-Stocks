import React, { useState } from "react";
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

  const stocks = [
    {
      id: 1,
      symbol: "AAPL",
      company: "Apple Inc.",
      sector: "Technology",
      category: "Top Gainer",
      price: 229.81,
      change: "+3.21%",
    },

    {
      id: 2,
      symbol: "NVDA",
      company: "NVIDIA",
      sector: "Semiconductor",
      category: "Trending",
      price: 156.7,
      change: "+5.94%",
    },

    {
      id: 3,
      symbol: "TSLA",
      company: "Tesla",
      sector: "Automotive",
      category: "Top Loser",
      price: 241.44,
      change: "-2.81%",
    },

    {
      id: 4,
      symbol: "AMZN",
      company: "Amazon",
      sector: "E-Commerce",
      category: "Trending",
      price: 218.56,
      change: "+1.42%",
    },

    {
      id: 5,
      symbol: "NFLX",
      company: "Netflix",
      sector: "Entertainment",
      category: "Top Gainer",
      price: 1198.35,
      change: "+4.30%",
    },

    {
      id: 6,
      symbol: "JPM",
      company: "JPMorgan Chase",
      sector: "Banking",
      category: "Trending",
      price: 296.8,
      change: "+1.17%",
    },

    {
      id: 7,
      symbol: "META",
      company: "Meta",
      sector: "Media",
      category: "Top Gainer",
      price: 782.15,
      change: "+2.91%",
    },

    {
      id: 8,
      symbol: "PG",
      company: "Procter & Gamble",
      sector: "Consumer",
      category: "Top Loser",
      price: 158.42,
      change: "-1.83%",
    },

    {
      id: 9,
      symbol: "MSFT",
      company: "Microsoft",
      sector: "Technology",
      category: "Trending",
      price: 515.27,
      change: "+2.74%",
    },

    {
      id: 10,
      symbol: "AMD",
      company: "AMD",
      sector: "Semiconductor",
      category: "Top Gainer",
      price: 182.6,
      change: "+4.12%",
    },
  ];
  // ===========================
  // FILTER LOGIC
  // ===========================

  const filteredStocks = stocks.filter((stock) => {
    // Search Filter
    const matchesSearch =
      stock.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stock.symbol.toLowerCase().includes(searchTerm.toLowerCase());

    // Sector Filter
    const matchesSector =
      selectedSector === "All" || stock.sector === selectedSector;

    // Category Filter
    const matchesCategory =
      selectedCategory === "All Stocks" || stock.category === selectedCategory;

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

        <button className="logoutBtn" onClick={() => navigate("/login")}>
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
            <div className="wallet">₹42,580.44</div>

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

              <span>Sam Blake</span>

              {showProfile && (
                <div className="profileBox">
                  <p onClick={() => navigate("/profile")}>My Profile</p>

                  <p onClick={() => navigate("/settings")}>Settings</p>

                  <p onClick={() => navigate("/login")}>Logout</p>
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
              "Technology",
              "Semiconductor",
              "Automotive",
              "E-Commerce",
              "Entertainment",
              "Banking",
              "Media",
              "Consumer",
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
                key={stock.id}
                className="stockCard"
                onClick={() => navigate(`/StockDetails/${stock.symbol}`)}
              >
                <div className="cardTop">
                  <div className="stockLogo">{stock.symbol[0]}</div>

                  <div
                    className={`stockChange ${
                      stock.change.startsWith("+") ? "green" : "red"
                    }`}
                  >
                    {stock.change}
                  </div>
                </div>
                <h3 className="companyName">{stock.company}</h3>
                <p className="companySymbol">{stock.symbol}</p>
                <h2 className="stockPrice">${stock.price}</h2>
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
