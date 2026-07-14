import React, { useState, useEffect } from "react";
import axios from "axios";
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

  const [buyLoading, setBuyLoading] = useState(false);

  const [dashboardData, setDashboardData] = useState({
  balance: 0,
});

const [userName, setUserName] = useState("");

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

  const [watchlist, setWatchlist] = useState([]);

  // ==========================
  // AVAILABLE STOCKS
  // ==========================

  const availableStocks = [
  { symbol: "TCS", color: "#2563eb" },
  { symbol: "WIPRO", color: "#16a34a" },
];

  // ==========================
  // FUNCTIONS
  // ==========================

const fetchWatchlist = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.get(
      "http://localhost:5000/api/watchlist",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log(data);
    setWatchlist(data);
  } catch (err) {
  alert(err.response?.data?.message || "Unable to load watchlist");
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

  const removeStock = async (symbol) => {
  try {
    const token = localStorage.getItem("token");

    await axios.delete(
      `http://localhost:5000/api/watchlist/${symbol}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    await fetchWatchlist();

  } catch (err) {
    alert(err.response?.data?.message || "Unable to remove stock");
  }
};

  const openBuyModal = (stock) => {
    setSelectedStock(stock);
    setQuantity(1);
    setShowBuyModal(true);
  };

  const addToWatchlist = async (symbol) => {
  try {
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/watchlist",
      {
        symbol,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchWatchlist();

  } catch (err) {
    alert(err.response?.data?.message || "Something went wrong");
  }
};

const confirmBuy = async () => {
  try {
    setBuyLoading(true);

    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/trade/buy",
      {
        symbol: selectedStock.symbol,
        quantity,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    await fetchDashboard();
    await fetchWatchlist();

    setShowBuyModal(false);
    setShowSuccessModal(true);

  } catch (err) {
    alert(err.response?.data?.message || "Something went wrong");
  } finally {
    setBuyLoading(false);
  }
};
  const totalPrice = selectedStock
  ? (selectedStock.currentPrice * quantity).toFixed(2)
  : 0;

    useEffect(() => {
  const loadData = async () => {
    await Promise.all([
      fetchWatchlist(),
      fetchDashboard(),
      fetchProfile(),
    ]);
  };

  loadData();
}, []);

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

            <li onClick={() => navigate("/Markets")}>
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

        <button
  className="logoutBtn"
  onClick={() => {
    localStorage.removeItem("token");
    navigate("/login");
  }}
>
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
            <div className="wallet">₹{(dashboardData.balance || 0).toLocaleString()}</div>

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

              <span>{userName}</span>

              {showProfile && (
                <div className="profileBox">
                  <p onClick={() => navigate("/profile")}>My Profile</p>

                  <p onClick={() => navigate("/settings")}>Settings</p>

                  <p onClick={() => {
  localStorage.removeItem("token");
  navigate("/login");
}}>Logout</p>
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
              <button
  key={index}
  className="addStockBtn"
  onClick={() => addToWatchlist(stock.symbol)}
>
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
          {watchlist.map((item) => (
            <div className="watchCard" key={item._id}>
              {/* Remove Button */}

              <button
                className="removeBtn"
                onClick={() => removeStock(item.stock.symbol)}
              >
                <FaTimes />
              </button>

              {/* Stock Logo */}

              <div
  className="stockAvatar"
  style={{ background: item.stock.color }}
>
                {item.stock.symbol.substring(0, 2)}
              </div>

              {/* Company */}

              <h3>{item.stock.companyName}</h3>

              <p className="symbol">{item.stock.symbol}</p>

              <span className="sector">{item.stock.sector}</span>

              {/* Price */}

              <h2 className="price">₹{item.stock.currentPrice.toLocaleString()}</h2>

              {/* Today's Change */}

              <p
  className={
    item.stock.change.startsWith("+") ? "green" : "red"
  }
>
  {item.stock.change}
</p>

              <small
  className={
    item.stock.color === "green" ? "green" : "red"
  }
>
  {item.stock.today}
</small>

              {/* Mini Chart */}

              <div className="miniChart">📈</div>

              {/* Buttons */}

              <div className="cardButtons">
                <button
  className="buyBtn"
  onClick={() => openBuyModal(item.stock)}
  disabled={buyLoading}
>
                  Buy
                </button>

                <button
                  className="detailsBtn"
                  onClick={() => navigate(`/stockdetails/${item.stock.symbol}`)}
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
                Company :<strong> {selectedStock.companyName}</strong>
              </p>

              <p>
                Price :<strong>₹{selectedStock.currentPrice.toLocaleString()}</strong>
              </p>

              <label>Quantity</label>

              <input
  type="number"
  min="1"
  value={quantity}
  onChange={(e) =>
    setQuantity(Math.max(1, Number(e.target.value)))
  }
/>

              <h3>Total : ₹{totalPrice}</h3>

              <div className="modalButtons">
                <button
  className="confirmBtn"
  onClick={confirmBuy}
  disabled={buyLoading}
>
  {buyLoading ? "Buying..." : "Confirm Buy"}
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
                <strong> {selectedStock?.companyName}</strong>
              </p>

              <p>
                Total Paid :<strong> ₹{totalPrice}</strong>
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
