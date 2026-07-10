import React, { useState } from "react";
import "./StockDetails.css";

import { useNavigate, useParams } from "react-router-dom";

import {
  FaArrowLeft,
  FaBell,
  FaUserCircle,
  FaHome,
  FaChartLine,
  FaBriefcase,
  FaExchangeAlt,
  FaBookmark,
  FaCog,
  FaSignOutAlt,
  FaWallet,
} from "react-icons/fa";

import logo from "../../assets/logo/logo.png";

const StockDetails = () => {
  const navigate = useNavigate();

  const { symbol } = useParams();

  // ===============================
  // POPUP STATES
  // ===============================

  const [showNotification, setShowNotification] = useState(false);

  const [showProfile, setShowProfile] = useState(false);

  const [showBuyModal, setShowBuyModal] = useState(false);

  const [showSellModal, setShowSellModal] = useState(false);

  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const notifications = [
    "Apple crossed +4%",
    "Tesla reached your alert price",
    "Microsoft declared dividend",
    "Portfolio updated successfully",
  ];

  // ===============================
  // SAMPLE STOCK DATABASE
  // ===============================

  const stockDatabase = [
    {
      symbol: "AAPL",
      company: "Apple Inc.",
      sector: "Technology",
      price: 229.81,
      change: "+3.21%",
      marketCap: "$3.42T",
      pe: "34.5",
      volume: "61.8M",
      high: "$231.45",
      low: "$224.70",
      about:
        "Apple designs and manufactures smartphones, laptops, tablets and software services. It is one of the world's largest technology companies.",
    },

    {
      symbol: "NVDA",
      company: "NVIDIA",
      sector: "Semiconductor",
      price: 156.7,
      change: "+5.94%",
      marketCap: "$3.82T",
      pe: "58.2",
      volume: "72.4M",
      high: "$159.30",
      low: "$151.12",
      about:
        "NVIDIA develops GPUs and AI computing platforms powering gaming, data centers and artificial intelligence applications.",
    },

    {
      symbol: "TSLA",
      company: "Tesla",
      sector: "Automotive",
      price: 241.44,
      change: "-2.81%",
      marketCap: "$780B",
      pe: "121.3",
      volume: "89.2M",
      high: "$248.60",
      low: "$238.10",
      about:
        "Tesla designs electric vehicles, batteries and renewable energy solutions with a strong focus on autonomous driving.",
    },

    {
      symbol: "MSFT",
      company: "Microsoft",
      sector: "Technology",
      price: 515.27,
      change: "+2.74%",
      marketCap: "$3.71T",
      pe: "38.4",
      volume: "33.6M",
      high: "$519.80",
      low: "$509.20",
      about:
        "Microsoft develops Windows, Azure Cloud, Office 365 and AI technologies serving businesses and consumers worldwide.",
    },

    {
      symbol: "AMZN",
      company: "Amazon",
      sector: "E-Commerce",
      price: 218.56,
      change: "+1.42%",
      marketCap: "$2.34T",
      pe: "49.7",
      volume: "42.7M",
      high: "$221.05",
      low: "$214.80",
      about:
        "Amazon is a global leader in e-commerce, cloud computing and digital entertainment services.",
    },

    {
      symbol: "META",
      company: "Meta Platforms",
      sector: "Media",
      price: 782.15,
      change: "+2.91%",
      marketCap: "$1.97T",
      pe: "31.4",
      volume: "18.5M",
      high: "$789.60",
      low: "$770.20",
      about:
        "Meta owns Facebook, Instagram, WhatsApp and develops AI and virtual reality technologies.",
    },
  ];

  // ===============================
  // FIND SELECTED STOCK
  // ===============================

  const stock =
    stockDatabase.find((item) => item.symbol === symbol) || stockDatabase[0];

  // ===============================
  // QUANTITY
  // ===============================

  const [quantity, setQuantity] = useState(1);

  const totalAmount = (stock.price * quantity).toFixed(2);

  // ======================================
  // JSX START
  // ======================================

  return (
    <div className="stockDetails">
      {/* ================= SIDEBAR ================= */}

      <div className="sidebar">
        <div>
          <div className="logo">
            <img src={logo} alt="logo" />

            <h2>SB Stocks</h2>
          </div>

          <ul>
            <li>
              <button type="button" onClick={() => navigate("/dashboard")}>
                <FaHome />
                Dashboard
              </button>
            </li>

            <li className="active">
              <button type="button" onClick={() => navigate("/Markets")}>
                <FaChartLine />
                Markets
              </button>
            </li>

            <li>
              <button type="button" onClick={() => navigate("/portfolio")}>
                <FaBriefcase />
                Portfolio
              </button>
            </li>

            <li>
              <button type="button" onClick={() => navigate("/transactions")}>
                <FaExchangeAlt />
                Transactions
              </button>
            </li>

            <li>
              <button type="button" onClick={() => navigate("/watchlist")}>
                <FaBookmark />
                Watchlist
              </button>
            </li>

            <li>
              <button type="button" onClick={() => navigate("/profile")}>
                <FaUserCircle />
                Profile
              </button>
            </li>

            <li>
              <button type="button" onClick={() => navigate("/settings")}>
                <FaCog />
                Settings
              </button>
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
        {/* ================= TOP BAR ================= */}

        <div className="topbar">
          <div className="leftTop">
            <button className="backBtn" onClick={() => navigate("/Markets")}>
              <FaArrowLeft />
            </button>

            <h2>Stock Details</h2>
          </div>

          <div className="topRight">
            <div className="wallet">
              <FaWallet />
              ₹42,580.44
            </div>

            {/* Notification */}

            <div className="notification">
              <FaBell
                className="icon"
                onClick={() => setShowNotification(!showNotification)}
              />

              {showNotification && (
                <div className="notificationBox">
                  <h4>Notifications</h4>

                  {notifications.map((item) => (
                    <p key={item}>{item}</p>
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
                  <button type="button" onClick={() => navigate("/profile")}>
                    My Profile
                  </button>

                  <button type="button" onClick={() => navigate("/settings")}>
                    Settings
                  </button>

                  <button type="button" onClick={() => navigate("/login")}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* ==========================================
            COMPANY HEADER
        ========================================== */}

        <div className="companyHeader">
          <div className="companyLeft">
            <div className="companyLogo">{stock.symbol}</div>

            <div>
              <h1>{stock.company}</h1>

              <p>
                {stock.symbol} • {stock.sector}
              </p>
            </div>
          </div>

          <div className="companyRight">
            <h1>${stock.price}</h1>

            <p className={stock.change.includes("+") ? "gain" : "loss"}>
              {stock.change} Today
            </p>
          </div>
        </div>

        {/* ==========================================
            ACTION BUTTONS
        ========================================== */}

        <div className="actionButtons">
          <button className="buyBtn" onClick={() => setShowBuyModal(true)}>
            Buy Stock
          </button>

          <button className="sellBtn" onClick={() => setShowSellModal(true)}>
            Sell Stock
          </button>
        </div>

        {/* ==========================================
            STOCK INFORMATION
        ========================================== */}

        <div className="detailsGrid">
          <div className="infoCard">
            <h3>Market Cap</h3>

            <h2>{stock.marketCap}</h2>
          </div>

          <div className="infoCard">
            <h3>P/E Ratio</h3>

            <h2>{stock.pe}</h2>
          </div>

          <div className="infoCard">
            <h3>Volume</h3>

            <h2>{stock.volume}</h2>
          </div>

          <div className="infoCard">
            <h3>52 Week High</h3>

            <h2>{stock.high}</h2>
          </div>

          <div className="infoCard">
            <h3>52 Week Low</h3>

            <h2>{stock.low}</h2>
          </div>
        </div>

        {/* ==========================================
            CHART SECTION
        ========================================== */}

        <div className="chartCard">
          <div className="chartHeader">
            <h2>Price Performance</h2>

            <p>Last 30 Days</p>
          </div>

          <div className="chartArea">
            <FaChartLine className="chartIcon" />

            <h3>Interactive Stock Chart</h3>

            <p>Chart will be connected with live stock API later.</p>
          </div>
        </div>

        {/* ==========================================
            ABOUT COMPANY
        ========================================== */}

        <div className="aboutCard">
          <h2>About Company</h2>

          <p>{stock.about}</p>
        </div>
        {/* ==========================================
              BUY MODAL
        ========================================== */}

        {showBuyModal && (
          <div className="modalOverlay">
            <div className="tradeModal">
              <h2>Buy Stock</h2>

              <h3>{stock.company}</h3>

              <p>Current Price : ${stock.price}</p>

              <div className="quantityBox">
                <button
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                >
                  -
                </button>

                <span>{quantity}</span>

                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>

              <h3>Total : ${totalAmount}</h3>

              <div className="modalButtons">
                <button
                  className="cancelBtn"
                  onClick={() => setShowBuyModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="confirmBtn"
                  onClick={() => {
                    setShowBuyModal(false);

                    setShowSuccessModal(true);
                  }}
                >
                  Confirm Buy
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
              SELL MODAL
        ========================================== */}

        {showSellModal && (
          <div className="modalOverlay">
            <div className="tradeModal">
              <h2>Sell Stock</h2>

              <h3>{stock.company}</h3>

              <p>Current Price : ${stock.price}</p>

              <div className="quantityBox">
                <button
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                >
                  -
                </button>

                <span>{quantity}</span>

                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>

              <h3>Total : ${totalAmount}</h3>

              <div className="modalButtons">
                <button
                  className="cancelBtn"
                  onClick={() => setShowSellModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="sellConfirmBtn"
                  onClick={() => {
                    setShowSellModal(false);

                    setShowSuccessModal(true);
                  }}
                >
                  Confirm Sell
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            PART 2B STARTS HERE

        ========================================== */}
        {/* ==========================================
              SUCCESS MODAL
        ========================================== */}

        {showSuccessModal && (
          <div className="modalOverlay">
            <div className="successModal">
              <h1>✅</h1>

              <h2>Transaction Successful</h2>

              <p>Your virtual trade has been completed successfully.</p>

              <button
                className="confirmBtn"
                onClick={() => setShowSuccessModal(false)}
              >
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StockDetails;
