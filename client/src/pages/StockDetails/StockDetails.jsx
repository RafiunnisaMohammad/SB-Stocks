import React, { useState, useEffect } from "react";
import axios from "axios";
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

  const [stock, setStock] = useState(null);

const [dashboardData, setDashboardData] = useState({
  balance: 0,
});

const [userName, setUserName] = useState("");

  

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

  

  // ===============================
  // FIND SELECTED STOCK
  // ===============================


  // ===============================
  // QUANTITY
  // ===============================

  useEffect(() => {
  const fetchStock = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/stocks/${symbol}`
      );

      setStock(data);
    } catch (err) {
      console.log(err);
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
    } catch (err) {
      console.log(err);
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
    } catch (err) {
      console.log(err);
    }
  };

  fetchStock();
  fetchDashboard();
  fetchProfile();
}, [symbol]);

const buyStock = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.post(
      "http://localhost:5000/api/trade/buy",
      {
        symbol: stock.symbol,
        quantity,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(data.message);

    setDashboardData((prev) => ({
      ...prev,
      balance: data.remainingBalance,
    }));

    setShowBuyModal(false);
    setShowSuccessModal(true);

  } catch (err) {
    alert(err.response?.data?.message || "Buy failed");
  }
};

const sellStock = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.post(
      "http://localhost:5000/api/trade/sell",
      {
        symbol: stock.symbol,
        quantity,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(data.message);

    setDashboardData((prev) => ({
      ...prev,
      balance: data.remainingBalance,
    }));

    setShowSellModal(false);
    setShowSuccessModal(true);

  } catch (err) {
    alert(err.response?.data?.message || "Sell failed");
  }
};

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userInfo");
  navigate("/login");
};

  const [quantity, setQuantity] = useState(1);

 const totalAmount = stock
  ? (stock.currentPrice * quantity).toFixed(2)
  : 0;

  // ======================================
  // JSX START
  // ======================================

  if (!stock) {
  return <h2 style={{ padding: "30px" }}>Loading...</h2>;
}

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

        <button className="logoutBtn" onClick={handleLogout}>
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
              ₹{dashboardData.balance}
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

              <span>{userName}</span>

              {showProfile && (
                <div className="profileBox">
                  <button type="button" onClick={() => navigate("/profile")}>
                    My Profile
                  </button>

                  <button type="button" onClick={() => navigate("/settings")}>
                    Settings
                  </button>

                  <button type="button" onClick={handleLogout}>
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
              <h1>{stock.companyName}</h1>

              <p>
                {stock.symbol} • {stock.sector}
              </p>
            </div>
          </div>

          <div className="companyRight">
            <h1>₹{stock.currentPrice}</h1>

            <p className={
  stock.currentPrice >= stock.previousPrice
    ? "gain"
    : "loss"
}>
              {stock.currentPrice > stock.previousPrice
  ? `▲ +${(
      ((stock.currentPrice - stock.previousPrice) /
        stock.previousPrice) *
      100
    ).toFixed(2)}% Today`
  : stock.currentPrice < stock.previousPrice
  ? `▼ ${(
      ((stock.previousPrice - stock.currentPrice) /
        stock.previousPrice) *
      100
    ).toFixed(2)}% Today`
  : "0.00% Today"}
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

          <p>
  {stock.companyName} operates in the {stock.sector} sector.
</p>
        </div>
        {/* ==========================================
              BUY MODAL
        ========================================== */}

        {showBuyModal && (
          <div className="modalOverlay">
            <div className="tradeModal">
              <h2>Buy Stock</h2>

              <h3>{stock.companyName}</h3>

              <p>Current Price : ₹{stock.currentPrice}</p>

              <div className="quantityBox">
                <button
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                >
                  -
                </button>

                <span>{quantity}</span>

                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>

              <h3>Total : ₹{totalAmount}</h3>

              <div className="modalButtons">
                <button
                  className="cancelBtn"
                  onClick={() => setShowBuyModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="confirmBtn"
                  onClick={buyStock}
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

              <h3>{stock.companyName}</h3>

              <p>Current Price : ₹{stock.currentPrice}</p>

              <div className="quantityBox">
                <button
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                >
                  -
                </button>

                <span>{quantity}</span>

                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>

              <h3>Total : ₹{totalAmount}</h3>

              <div className="modalButtons">
                <button
                  className="cancelBtn"
                  onClick={() => setShowSellModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="sellConfirmBtn"
                  onClick={sellStock}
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
