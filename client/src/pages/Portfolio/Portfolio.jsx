import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Portfolio.css";
import logo from "../../assets/logo/logo.png";

import {
  FaHome,
  FaChartLine,
  FaBriefcase,
  FaExchangeAlt,
  FaBookmark,
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
  FaSearch,
  FaBell,
  FaArrowUp,
  FaArrowDown,
  FaPlus,
  FaDollarSign,
} from "react-icons/fa";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const performanceData = [
  { month: "Jan", value: 32500 },
  { month: "Feb", value: 35100 },
  { month: "Mar", value: 33800 },
  { month: "Apr", value: 38600 },
  { month: "May", value: 42100 },
  { month: "Jun", value: 45620 },
];

const allocationData = [
  { name: "TSLA", value: 6286, color: "#2563eb" },
  { name: "AAPL", value: 4125, color: "#10b981" },
  { name: "MSFT", value: 3890, color: "#f59e0b" },
  { name: "NVDA", value: 2750, color: "#ef4444" },
  { name: "AMZN", value: 2100, color: "#8b5cf6" },
];

const holdingsData = [
  {
    id: 1,
    symbol: "TSLA",
    company: "Tesla Inc.",
    shares: 12,
    price: 523.84,
    change: "+2.41%",
  },
  {
    id: 2,
    symbol: "AAPL",
    company: "Apple Inc.",
    shares: 20,
    price: 206.54,
    change: "+1.15%",
  },
  {
    id: 3,
    symbol: "MSFT",
    company: "Microsoft",
    shares: 8,
    price: 486.22,
    change: "-0.64%",
  },
  {
    id: 4,
    symbol: "NVDA",
    company: "NVIDIA",
    shares: 15,
    price: 183.17,
    change: "+3.28%",
  },
];

const notifications = [
  "Tesla gained 4.2% today.",
  "Your dividend has been credited.",
  "Apple announced quarterly earnings.",
  "Portfolio value increased by 2.6%.",
];

const COLORS = ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

function Portfolio() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const [showNotifications, setShowNotifications] = useState(false);

  const [showProfile, setShowProfile] = useState(false);

  const [selectedAsset, setSelectedAsset] = useState(allocationData[0]);

  const [showSellModal, setShowSellModal] = useState(false);

  const [selectedHolding, setSelectedHolding] = useState(null);

  const [sellQuantity, setSellQuantity] = useState(1);
  return (
    <div className="portfolioPage">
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
              <button type="button" onClick={() => navigate("/portfolio")}>
                <FaBriefcase />
                Portfolio
              </button>
            </li>

            <li>
              <button type="button" onClick={() => navigate("/Markets")}>
                <FaChartLine />
                Markets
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
          <div className="searchBox">
            <FaSearch className="searchIcon" />

            <input
              type="text"
              placeholder="Search holdings..."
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

        <div className="portfolioHeader">
          <div>
            <h1>Portfolio</h1>

            <p>Track your investments and portfolio performance.</p>
          </div>

          <button
            className="addInvestmentBtn"
            onClick={() => navigate("/Markets")}
          >
            <FaPlus />
            Add Investment
          </button>
        </div>
        {/* ================= SUMMARY CARDS ================= */}

        <div className="summaryCards">
          <div className="summaryCard totalBalance">
            <div className="cardIcon blue">
              <FaDollarSign />
            </div>

            <div className="cardInfo">
              <h5>Total Portfolio Value</h5>
              <h2>₹42,580.44</h2>

              <span className="positive">
                <FaArrowUp />
                +8.25% This Month
              </span>
            </div>
          </div>

          <div className="summaryCard">
            <div className="cardIcon green">
              <FaArrowUp />
            </div>

            <div className="cardInfo">
              <h5>Total Profit</h5>

              <h2>₹8,925.20</h2>

              <span className="positive">+₹2,145.60 Today</span>
            </div>
          </div>

          <div className="summaryCard">
            <div className="cardIcon orange">
              <FaChartLine />
            </div>

            <div className="cardInfo">
              <h5>Total Holdings</h5>

              <h2>4 Stocks</h2>

              <span>Tesla, Apple, Microsoft & NVIDIA</span>
            </div>
          </div>

          <div className="summaryCard">
            <div className="cardIcon red">
              <FaArrowDown />
            </div>

            <div className="cardInfo">
              <h5>Today's Change</h5>

              <h2 style={{ color: "#16a34a" }}>+₹865.42</h2>

              <span className="positive">+2.07%</span>
            </div>
          </div>
        </div>

        {/* ================= CHART SECTION ================= */}

        <div className="chartGrid">
          {/* ========= PERFORMANCE GRAPH ========= */}

          <div className="graphCard">
            <div className="cardHeader">
              <div>
                <h3>Performance</h3>

                <p>Portfolio growth over the last 6 months</p>
              </div>
            </div>

            <div className="graphContainer">
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient
                      id="portfolioGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#2563eb"
                        stopOpacity={0.45}
                      />

                      <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" vertical={false} />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip
                    formatter={(value) => [
                      `₹${value.toLocaleString()}`,
                      "Portfolio Value",
                    ]}
                  />

                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#2563eb"
                    strokeWidth={3}
                    fill="url(#portfolioGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          {/* ========= ASSET ALLOCATION ========= */}

          <div className="allocationCard">
            <div className="cardHeader">
              <div>
                <h3>Asset Allocation</h3>
                <p>Click a slice to view details</p>
              </div>
            </div>

            <div className="allocationContent">
              <div className="pieChart">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={allocationData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={75}
                      outerRadius={110}
                      paddingAngle={3}
                      onClick={(data) => setSelectedAsset(data)}
                    >
                      {allocationData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>

                    <Tooltip
                      formatter={(value) => [
                        `₹${value.toLocaleString()}`,
                        "Investment",
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="assetDetails">
                <h2>{selectedAsset.name}</h2>

                <h3>₹{selectedAsset.value.toLocaleString()}</h3>

                <div className="assetColor">
                  <span
                    className="colorCircle"
                    style={{
                      background: selectedAsset.color,
                    }}
                  />

                  <p>Current Investment</p>
                </div>

                <button
                  className="viewMarketBtn"
                  onClick={() => navigate("/Markets")}
                >
                  View in Market
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ================= HOLDINGS SECTION ================= */}

        <div className="holdingsSection">
          <div className="sectionHeader">
            <div>
              <h2>Holdings</h2>

              <p>Manage your current investments</p>
            </div>
          </div>

          <div className="holdingsTable">
            <table>
              <thead>
                <tr>
                  <th>Stock</th>

                  <th>Shares</th>

                  <th>Price</th>

                  <th>Change</th>

                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {holdingsData
                  .filter(
                    (stock) =>
                      stock.symbol
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                      stock.company
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()),
                  )
                  .map((stock) => (
                    <tr key={stock.id}>
                      <td>
                        <div className="stockInfo">
                          <div className="stockLogo">
                            {stock.symbol.charAt(0)}
                          </div>

                          <div>
                            <h4>{stock.symbol}</h4>

                            <p>{stock.company}</p>
                          </div>
                        </div>
                      </td>

                      <td>{stock.shares}</td>

                      <td>₹{stock.price.toLocaleString()}</td>

                      <td>
                        <span
                          className={
                            stock.change.startsWith("+") ? "gain" : "loss"
                          }
                        >
                          {stock.change}
                        </span>
                      </td>

                      <td>
                        <button
                          className="sellBtn"
                          onClick={() => {
                            setSelectedHolding(stock);
                            setSellQuantity(1);
                            setShowSellModal(true);
                          }}
                        >
                          Sell
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= SELL MODAL ================= */}

        {showSellModal && selectedHolding && (
          <div className="modalOverlay">
            <div className="sellModal">
              <div className="modalHeader">
                <h2>Sell {selectedHolding.symbol}</h2>

                <button
                  className="closeBtn"
                  onClick={() => setShowSellModal(false)}
                >
                  ×
                </button>
              </div>

              <div className="modalBody">
                <div className="stockSummary">
                  <h3>{selectedHolding.company}</h3>

                  <p>
                    Current Price :
                    <strong>₹{selectedHolding.price.toLocaleString()}</strong>
                  </p>

                  <p>
                    Available Shares :<strong>{selectedHolding.shares}</strong>
                  </p>
                </div>

                <div className="quantityBox">
                  <label>Quantity</label>

                  <div className="quantityControls">
                    <button
                      onClick={() =>
                        setSellQuantity((prev) => Math.max(1, prev - 1))
                      }
                    >
                      -
                    </button>

                    <span>{sellQuantity}</span>

                    <button
                      onClick={() =>
                        setSellQuantity((prev) =>
                          Math.min(selectedHolding.shares, prev + 1),
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="estimateBox">
                  <h3>Estimated Amount</h3>

                  <h2>
                    ₹{(selectedHolding.price * sellQuantity).toLocaleString()}
                  </h2>
                </div>
                <div className="modalButtons">
                  <button
                    className="cancelBtn"
                    onClick={() => setShowSellModal(false)}
                  >
                    Cancel
                  </button>

                  <button
                    className="confirmSellBtn"
                    onClick={() => {
                      alert(
                        `Successfully sold ${sellQuantity} share(s) of ${selectedHolding.symbol}`,
                      );

                      setShowSellModal(false);
                    }}
                  >
                    Confirm Sell
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Portfolio;
