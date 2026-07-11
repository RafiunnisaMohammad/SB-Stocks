import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Transaction.css";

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
} from "react-icons/fa";


export default function Transaction() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const [transactions, setTransactions] = useState([]);
const [dashboardData, setDashboardData] = useState({
  balance: 0,
});

const [userName, setUserName] = useState("");

  const [activeTab, setActiveTab] = useState("ALL");

  const [showNotifications, setShowNotifications] = useState(false);

  const [showProfile, setShowProfile] = useState(false);

  const notifications = [
    "AAPL order completed",

    "NVDA price updated",

    "TSLA sold successfully",
  ];

  const fetchTransactions = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.get(
      "http://localhost:5000/api/trade/transactions",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setTransactions(data);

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

useEffect(() => {
  fetchTransactions();
  fetchDashboard();
  fetchProfile();
}, []);

  return (
    <div className="appShell">
      {/* ================= SIDEBAR ================= */}

      <div className="sidebar">
        <div>
          <div className="logo">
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

            <li className="active">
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
      <div className="transactionPage">
        {/* SIDEBAR (you already have same component, so assume reused) */}

        <div className="mainContent">
          {/* TOP BAR */}

          <div className="topbar">
            {/* SEARCH */}

            <div className="searchBox">
              <FaSearch className="searchIcon" />

              <input
                type="text"
                placeholder="Search by symbol or order ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* RIGHT SIDE */}

            <div className="topRight">
              <div className="wallet">
  ₹{dashboardData.balance}
</div>

              {/* NOTIFICATIONS */}

              <div className="notification">
                <FaBell
                  className="icon"
                  onClick={() => setShowNotifications(!showNotifications)}
                />

                {showNotifications && (
                  <div className="notificationBox">
                    <h4>Notifications</h4>

                    {notifications.map((n, i) => (
                      <p key={i}>{n}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* PROFILE */}

              <div className="profile">
                <FaUserCircle
                  className="profileIcon"
                  onClick={() => setShowProfile(!showProfile)}
                />

                <span>{userName}</span>

                {showProfile && (
                  <div className="profileBox">
                    <p>My Profile</p>

                    <p>Settings</p>

                    <p
  onClick={() => {
    localStorage.removeItem("token");
    navigate("/login");
  }}
>
  Logout
</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* PAGE HEADER */}

          <div className="pageHeader">
            <h2>Transaction History</h2>

            <p>Every virtual buy and sell you've made</p>
          </div>

          {/* ================= FILTER TABS ================= */}

          <div className="filterBar">
            <div className="tabs">
              <button
                className={activeTab === "ALL" ? "active" : ""}
                onClick={() => setActiveTab("ALL")}
              >
                All
              </button>

              <button
                className={activeTab === "BUY" ? "active" : ""}
                onClick={() => setActiveTab("BUY")}
              >
                BUY
              </button>

              <button
                className={activeTab === "SELL" ? "active" : ""}
                onClick={() => setActiveTab("SELL")}
              >
                SELL
              </button>
            </div>
          </div>

          {/* ================= TABLE ================= */}

          <div className="tableContainer">
            <table>
              <thead>
                <tr>
                  <th>ORDER ID</th>

                  <th>STOCK</th>

                  <th>TYPE</th>

                  <th>QTY</th>

                  <th>PRICE</th>

                  <th>TOTAL</th>

                  <th>DATE</th>

                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {transactions

                  .filter((tx) => {
                    const matchesSearch =
                      tx.stock.symbol

                        .toLowerCase()

                        .includes(searchTerm.toLowerCase()) ||
                      tx._id.toLowerCase().includes(searchTerm.toLowerCase());

                    const matchesTab =
  activeTab === "ALL" ||
  tx.transactionType === activeTab;

                    return matchesSearch && matchesTab;
                  })

                  .map((tx) => (
                    <tr key={tx._id}>
                      {/* ORDER ID */}

                      <td>TX-{tx._id.slice(-8).toUpperCase()}</td>

                      {/* STOCK */}

                      <td>
                        <div className="stockCell">
                          <div className="logo">{tx.stock.symbol.charAt(0)}</div>

                          <div>
                            <h4>{tx.stock.symbol}</h4>

                            <p>{tx.stock.companyName}</p>
                          </div>
                        </div>
                      </td>

                      {/* TYPE */}

                      <td>
                        <span className={`type ${tx.transactionType.toLowerCase()}`}>
                          {tx.transactionType}
                        </span>
                      </td>

                      {/* QTY */}

                      <td>{tx.quantity}</td>

                      {/* PRICE */}

                      <td>₹{tx.price.toFixed(2)}</td>

                      {/* TOTAL */}

                      <td>₹{tx.totalAmount.toLocaleString(undefined, {
  maximumFractionDigits: 2,
})}</td>

                      {/* DATE */}

                      <td>{new Date(tx.createdAt).toLocaleDateString()}</td>

                      {/* STATUS */}

                      <td>
                        <span className="status completed">
                          Completed
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
