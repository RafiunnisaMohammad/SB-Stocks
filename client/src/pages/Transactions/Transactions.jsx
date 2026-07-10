import React, { useState } from "react";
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

const transactionsData = [
  {
    id: "TX-10842",

    symbol: "AAPL",

    company: "Apple Inc.",

    type: "BUY",

    qty: 20,

    price: 198.5,

    total: 3970.0,

    date: "2026-06-28",

    status: "Completed",
  },

  {
    id: "TX-10839",

    symbol: "NVDA",

    company: "NVIDIA",

    type: "BUY",

    qty: 60,

    price: 102.3,

    total: 6138.0,

    date: "2026-06-24",

    status: "Completed",
  },

  {
    id: "TX-10833",

    symbol: "TSLA",

    company: "Tesla",

    type: "SELL",

    qty: 10,

    price: 268.9,

    total: 2689.0,

    date: "2026-06-20",

    status: "Completed",
  },

  {
    id: "TX-10827",

    symbol: "MSFT",

    company: "Microsoft",

    type: "BUY",

    qty: 15,

    price: 398.1,

    total: 5971.5,

    date: "2026-06-14",

    status: "Completed",
  },
];

export default function Transaction() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const [activeTab, setActiveTab] = useState("ALL");

  const [showNotifications, setShowNotifications] = useState(false);

  const [showProfile, setShowProfile] = useState(false);

  const notifications = [
    "AAPL order completed",

    "NVDA price updated",

    "TSLA sold successfully",
  ];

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

        <button className="logoutBtn" onClick={() => navigate("/login")}>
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
              <div className="wallet">₹42,580.44</div>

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

                <span>Sam Blake</span>

                {showProfile && (
                  <div className="profileBox">
                    <p>My Profile</p>

                    <p>Settings</p>

                    <p>Logout</p>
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
                {transactionsData

                  .filter((tx) => {
                    const matchesSearch =
                      tx.symbol

                        .toLowerCase()

                        .includes(searchTerm.toLowerCase()) ||
                      tx.id.toLowerCase().includes(searchTerm.toLowerCase());

                    const matchesTab =
                      activeTab === "ALL" || tx.type === activeTab;

                    return matchesSearch && matchesTab;
                  })

                  .map((tx) => (
                    <tr key={tx.id}>
                      {/* ORDER ID */}

                      <td>{tx.id}</td>

                      {/* STOCK */}

                      <td>
                        <div className="stockCell">
                          <div className="logo">{tx.symbol.charAt(0)}</div>

                          <div>
                            <h4>{tx.symbol}</h4>

                            <p>{tx.company}</p>
                          </div>
                        </div>
                      </td>

                      {/* TYPE */}

                      <td>
                        <span className={`type ${tx.type.toLowerCase()}`}>
                          {tx.type}
                        </span>
                      </td>

                      {/* QTY */}

                      <td>{tx.qty}</td>

                      {/* PRICE */}

                      <td>${tx.price.toFixed(2)}</td>

                      {/* TOTAL */}

                      <td>${tx.total.toLocaleString()}</td>

                      {/* DATE */}

                      <td>{tx.date}</td>

                      {/* STATUS */}

                      <td>
                        <span className={`status ${tx.status.toLowerCase()}`}>
                          {tx.status}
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
