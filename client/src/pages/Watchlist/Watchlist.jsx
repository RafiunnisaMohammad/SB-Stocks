import React, { useState } from "react";
import "./Watchlist.css";
import { useNavigate } from "react-router-dom";

import {
  FaSearch,
  FaBell,
  FaUserCircle,
  FaHome,
  FaChartLine,
  FaBriefcase,
  FaExchangeAlt,
  FaBookmark,
  FaCog,
  FaSignOutAlt,
  FaTimes,
  FaPlus,
} from "react-icons/fa";

import logo from "../../assets/logo/logo.png";

const Watchlist = () => {
  const navigate = useNavigate();

  // ==========================
  // STATES
  // ==========================

  const [showNotifications, setShowNotifications] = useState(false);

  const [showProfile, setShowProfile] = useState(false);

  const [showBuyModal, setShowBuyModal] = useState(false);

  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [selectedStock, setSelectedStock] = useState(null);

  const [quantity, setQuantity] = useState(1);

  // ==========================
  // NOTIFICATIONS
  // ==========================

  const notifications = [
    "Apple increased 5%",
    "Tesla reached your target",
    "NVIDIA is trending",
    "Portfolio updated",
  ];

  // ==========================
  // WATCHLIST DATA
  // ==========================

  const [watchlist, setWatchlist] = useState([
    {
      id: 1,
      symbol: "META",
      company: "Meta Platforms",
      sector: "Media",
      price: 563.27,
      change: "+2.18%",
      today: "+$12.02 today",
      color: "green",
    },

    {
      id: 2,
      symbol: "GOOGL",
      company: "Alphabet Inc.",
      sector: "Technology",
      price: 163.9,
      change: "-0.74%",
      today: "-$1.22 today",
      color: "red",
    },

    {
      id: 3,
      symbol: "NFLX",
      company: "Netflix Inc.",
      sector: "Entertainment",
      price: 701.35,
      change: "+1.05%",
      today: "+$7.28 today",
      color: "green",
    },

    {
      id: 4,
      symbol: "AMD",
      company: "Advanced Micro Devices",
      sector: "Semiconductor",
      price: 158.7,
      change: "-1.36%",
      today: "-$2.19 today",
      color: "red",
    },

    {
      id: 5,
      symbol: "DIS",
      company: "Walt Disney",
      sector: "Entertainment",
      price: 96.12,
      change: "+1.88%",
      today: "+$1.78 today",
      color: "green",
    },
  ]);

  // ==========================
  // AVAILABLE STOCKS
  // ==========================

  const availableStocks = [
    {
      symbol: "AAPL",
      color: "#111827",
    },

    {
      symbol: "MSFT",
      color: "#2563eb",
    },

    {
      symbol: "NVDA",
      color: "#16a34a",
    },

    {
      symbol: "TSLA",
      color: "#dc2626",
    },

    {
      symbol: "AMZN",
      color: "#f59e0b",
    },

    {
      symbol: "JPM",
      color: "#111827",
    },

    {
      symbol: "KO",
      color: "#dc2626",
    },
  ];

  // ==========================
  // FUNCTIONS
  // ==========================

  const removeStock = (id) => {
    setWatchlist(watchlist.filter((item) => item.id !== id));
  };

  const openBuyModal = (stock) => {
    setSelectedStock(stock);
    setQuantity(1);
    setShowBuyModal(true);
  };

  const confirmBuy = () => {
    setShowBuyModal(false);
    setShowSuccessModal(true);
  };

  const totalPrice = selectedStock
    ? (selectedStock.price * quantity).toFixed(2)
    : 0;

  return (
    <div className="watchlistPage">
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

            <li onClick={() => navigate("/stockmarket")}>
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

            <li className="active">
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
        {/* ================= TOP NAVBAR ================= */}

        <div className="topbar">
          <div className="searchBox">
            <FaSearch className="searchIcon" />

            <input type="text" placeholder="Search stocks, symbols..." />
          </div>

          <div className="topRight">
            <div className="wallet">₹42,580.44</div>

            {/* Notifications */}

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

            {/* Profile */}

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
          <h1>Watchlist</h1>

          <p>Keep an eye on the stocks you care about most.</p>
        </div>

        {/* ================= ADD WATCHLIST ================= */}

        <div className="addWatchlist">
          <h3>Add to Watchlist</h3>

          <div className="addStocks">
            {availableStocks.map((stock, index) => (
              <button key={index} className="addStockBtn">
                <span
                  className="stockCircle"
                  style={{
                    background: stock.color,
                  }}
                >
                  {stock.symbol.substring(0, 2)}
                </span>

                {stock.symbol}

                <FaPlus />
              </button>
            ))}
          </div>
        </div>

        {/* ================= WATCHLIST GRID ================= */}

        <div className="watchGrid">
          {watchlist.map((stock) => (
            <div className="watchCard" key={stock.id}>
              {/* Remove Button */}

              <button
                className="removeBtn"
                onClick={() => removeStock(stock.id)}
              >
                <FaTimes />
              </button>

              {/* Stock Logo */}

              <div className="stockAvatar" style={{ background: stock.color }}>
                {stock.symbol.substring(0, 2)}
              </div>

              {/* Company */}

              <h3>{stock.company}</h3>

              <p className="symbol">{stock.symbol}</p>

              <span className="sector">{stock.sector}</span>

              {/* Price */}

              <h2 className="price">${stock.price}</h2>

              {/* Today's Change */}

              <p className={stock.change.startsWith("+") ? "green" : "red"}>
                {stock.change}
              </p>

              <small className={stock.color === "green" ? "green" : "red"}>
                {stock.today}
              </small>

              {/* Mini Chart */}

              <div className="miniChart">📈</div>

              {/* Buttons */}

              <div className="cardButtons">
                <button className="buyBtn" onClick={() => openBuyModal(stock)}>
                  Buy
                </button>

                <button
                  className="detailsBtn"
                  onClick={() => navigate(`/stockdetails/${stock.symbol}`)}
                >
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ================= BUY MODAL ================= */}

        {showBuyModal && selectedStock && (
          <div className="modalOverlay">
            <div className="buyModal">
              <h2>Buy {selectedStock.symbol}</h2>

              <p>
                Company :<strong> {selectedStock.company}</strong>
              </p>

              <p>
                Price :<strong>${selectedStock.price}</strong>
              </p>

              <label>Quantity</label>

              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />

              <h3>Total : ${totalPrice}</h3>

              <div className="modalButtons">
                <button className="confirmBtn" onClick={confirmBuy}>
                  Confirm Buy
                </button>

                <button
                  className="cancelBtn"
                  onClick={() => setShowBuyModal(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= SUCCESS MODAL ================= */}

        {showSuccessModal && (
          <div className="modalOverlay">
            <div className="successModal">
              <h2>🎉 Purchase Successful</h2>

              <p>
                You have successfully purchased
                <strong>
                  {" "}
                  {quantity} share{quantity > 1 ? "s" : ""}
                </strong>{" "}
                of
                <strong> {selectedStock?.company}</strong>
              </p>

              <p>
                Total Paid :<strong> ${totalPrice}</strong>
              </p>

              <button
                className="successBtn"
                onClick={() => setShowSuccessModal(false)}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Watchlist;
