import React, { useState, useEffect } from "react";
import axios from "axios";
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



const notifications = [
  "Tesla gained 4.2% today.",
  "Your dividend has been credited.",
  "Apple announced quarterly earnings.",
  "Portfolio value increased by 2.6%.",
];


function Portfolio() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const [portfolio, setPortfolio] = useState([]);
const [dashboardData, setDashboardData] = useState({
  balance: 0,
});

const [userName, setUserName] = useState("");

  const [showNotifications, setShowNotifications] = useState(false);

  const [showProfile, setShowProfile] = useState(false);

  const [selectedAsset, setSelectedAsset] = useState(null);

  const [showSellModal, setShowSellModal] = useState(false);

  const [selectedHolding, setSelectedHolding] = useState(null);

  const [sellQuantity, setSellQuantity] = useState(1);

  

const COLORS = [
  "#2563eb",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
];

const allocationData = portfolio
  .filter((item) => item.stock)
  .map((item, index) => ({
    name: item.stock.symbol,
    value: item.quantity * item.stock.currentPrice,
    color: COLORS[index % COLORS.length],
  }));

  // ================= Portfolio Calculations =================

// Total portfolio value
const totalPortfolioValue = portfolio.reduce(
  (total, item) =>
    item.stock
      ? total + item.quantity * item.stock.currentPrice
      : total,
  0
);

// Total investment
const totalInvestment = portfolio.reduce(
  (total, item) => total + item.quantity * item.averageBuyPrice,
  0
);

// Total profit/loss
const totalProfit = totalPortfolioValue - totalInvestment;

// Today's change
const todaysChange = portfolio.reduce(
  (total, item) =>
    item.stock
      ? total +
        item.quantity *
          (item.stock.currentPrice - item.stock.previousPrice)
      : total,
  0
);

// Portfolio growth %
const growthPercentage =
  totalInvestment > 0
    ? ((totalProfit / totalInvestment) * 100).toFixed(2)
    : 0;

    const performanceData = [
{
month:"Investment",
value:totalInvestment,
},
{
month:"Current",
value:totalPortfolioValue,
},
];

    const fetchPortfolio = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.get(
      "http://localhost:5000/api/trade/portfolio",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setPortfolio(data);

    const validPortfolio = data.filter(item => item.stock);

if (validPortfolio.length > 0) {
  setSelectedAsset({
    name: validPortfolio[0].stock.symbol,
    value: validPortfolio[0].quantity * validPortfolio[0].stock.currentPrice,
    color: COLORS[0],
  });
} else {
  setSelectedAsset(null);
}} catch (err) {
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
  fetchPortfolio();
  fetchDashboard();
  fetchProfile();
}, []);

  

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

            <li>
              <button type="button" onClick={() => navigate("/Markets")}>
                <FaChartLine />
                Markets
              </button>
            </li>

            <li className="active">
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

        <button className="logoutBtn" onClick={() => {
  localStorage.removeItem("token");
  navigate("/login");
}}>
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
            <div className="wallet">
    ₹{dashboardData.balance}
</div>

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
              <h2>₹{totalPortfolioValue.toLocaleString()}</h2>

              <span className={totalProfit >= 0 ? "positive" : "negative"}>
  {totalProfit >= 0 ? <FaArrowUp /> : <FaArrowDown />}
  {growthPercentage}% Overall
</span>
            </div>
          </div>

          <div className="summaryCard">
            <div className="cardIcon green">
              <FaArrowUp />
            </div>

            <div className="cardInfo">
              <h5>Total Profit</h5>

              <h2
  style={{
    color: totalProfit >= 0 ? "#16a34a" : "#dc2626",
  }}
>
  ₹{totalProfit.toLocaleString(undefined, {
    maximumFractionDigits: 2,
  })}
</h2>

              <span className={todaysChange >= 0 ? "positive" : "negative"}>
₹{todaysChange.toLocaleString(undefined,{
maximumFractionDigits:2,
})} Today
</span>
            </div>
          </div>

          <div className="summaryCard">
            <div className="cardIcon orange">
              <FaChartLine />
            </div>

            <div className="cardInfo">
              <h5>Total Holdings</h5>

              <h2>{portfolio.length} Stocks</h2>

              <span>
  {portfolio
    .filter(item => item.stock)
    .map(item => item.stock.symbol)
    .join(", ")}
</span>
            </div>
          </div>

          <div className="summaryCard">
            <div className="cardIcon red">
              <FaArrowDown />
            </div>

            <div className="cardInfo">
              <h5>Today's Change</h5>

              <h2
  style={{
    color: todaysChange >= 0 ? "#16a34a" : "#dc2626",
  }}
>
  ₹{todaysChange.toLocaleString(undefined, {
    maximumFractionDigits: 2,
  })}
</h2>

<span
  className={todaysChange >= 0 ? "positive" : "negative"}
>
  {totalPortfolioValue > 0
    ? `${((todaysChange / totalPortfolioValue) * 100).toFixed(2)}%`
    : "0.00%"}
</span>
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
                <h2>{selectedAsset?.name}</h2>

                <h3>
  ₹{selectedAsset?.value?.toLocaleString() || 0}
</h3>

                <div className="assetColor">
                  <span
                    className="colorCircle"
                    style={{
  background: selectedAsset?.color,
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
                {portfolio
  .filter(item => item.stock)
  .filter(
    (item) =>
      item.stock.symbol
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      item.stock.companyName
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  )

  .map((item) => (
    <tr key={item._id}>
      <td>
        <div className="stockInfo">
          <div className="stockLogo">
            {item.stock.symbol.charAt(0)}
          </div>

          <div>
            <h4>{item.stock.symbol}</h4>

            <p>{item.stock.companyName}</p>
          </div>
        </div>
      </td>

      <td>{item.quantity}</td>

      <td>₹{item.stock.currentPrice}</td>

      <td>
  <span
    className={
      item.stock.currentPrice >= item.averageBuyPrice
        ? "gain"
        : "loss"
    }
  >
    {item.averageBuyPrice > 0
      ? (
          ((item.stock.currentPrice - item.averageBuyPrice) /
            item.averageBuyPrice) *
          100
        ).toFixed(2)
      : "0.00"}
    %
  </span>
</td>

      <td>
        <button
          className="sellBtn"
          onClick={() => {
            setSelectedHolding(item);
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
                <h2>Sell {selectedHolding.stock.symbol}</h2>

                <button
                  className="closeBtn"
                  onClick={() => setShowSellModal(false)}
                >
                  ×
                </button>
              </div>

              <div className="modalBody">
                <div className="stockSummary">
                  <h3>{selectedHolding.stock.companyName}</h3>

                  <p>
                    Current Price :
                    <strong>₹{selectedHolding.stock.currentPrice.toLocaleString()}</strong>
                  </p>

                  <p>
                    Available Shares :<strong>{selectedHolding.quantity}</strong>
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
                          Math.min(selectedHolding.quantity, prev + 1),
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
                    ₹{(
selectedHolding.stock.currentPrice * sellQuantity
).toLocaleString()}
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
                    onClick={async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.post(
      "http://localhost:5000/api/trade/sell",
      {
        symbol: selectedHolding.stock.symbol,
        quantity: sellQuantity,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(data.message);

await fetchPortfolio();
await fetchDashboard();

setShowSellModal(false);

  } catch (err) {
    alert(err.response?.data?.message || "Sell failed");
  }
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
