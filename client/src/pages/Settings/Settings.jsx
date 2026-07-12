import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Settings.css";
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
  FaPalette,
  FaShieldAlt,
  FaGlobe,
  FaLock,
  FaChevronRight,
  FaMoon,
  FaSun,
} from "react-icons/fa";

import logo from "../../assets/logo/logo.png";

const Settings = () => {
  const navigate = useNavigate();

  // ===========================
  // TOP BAR STATES
  // ===========================

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // ===========================
  // SETTINGS STATES
  // ===========================

  const [theme, setTheme] = useState(
  localStorage.getItem("theme") || "Light"
);

  const [priceAlerts, setPriceAlerts] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [marketNews, setMarketNews] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);

  const [twoFactor, setTwoFactor] = useState(false);

  const [publicProfile, setPublicProfile] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  const [language, setLanguage] = useState("English (US)");

  const [userName, setUserName] = useState("");
const [wallet, setWallet] = useState(0);

  // ===========================
  // SAMPLE NOTIFICATIONS
  // ===========================

  const notifications = [
    "Apple increased 5%",
    "Tesla reached your target",
    "NVIDIA is trending",
    "Portfolio updated",
  ];
  // ======================================
  // JSX START
  // ======================================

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
    setWallet(data.balance);

  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {
  document.body.className = "";

  if (theme === "Dark") {
    document.body.classList.add("dark-theme");
  }

  localStorage.setItem("theme", theme);
}, [theme]);

  return (
    <div className="settingsPage">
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

            <li onClick={() => navigate("/watchlist")}>
              <FaBookmark />
              Watchlist
            </li>

            <li onClick={() => navigate("/profile")}>
              <FaUserCircle />
              Profile
            </li>

            <li className="active" onClick={() => navigate("/settings")}>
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
            <div className="wallet">
₹{(wallet || 0).toLocaleString()}
</div>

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
          <h1>Settings</h1>

          <p>Customize your SB Stocks experience.</p>
        </div>

        {/* ================= SETTINGS GRID ================= */}

        <div className="settingsGrid">
          {/* ================= APPEARANCE ================= */}

          <div className="settingsCard">
            <div className="cardTitle">
              <FaPalette />

              <h2>Appearance</h2>
            </div>

            <p className="settingLabel">Theme</p>

            <div className="themeButtons">
              <button
                className={theme === "Light" ? "activeTheme" : ""}
                onClick={() => setTheme("Light")}
              >
                <FaSun />
                Light
              </button>

              <button
                className={theme === "Dark" ? "activeTheme" : ""}
                onClick={() => setTheme("Dark")}
              >
                <FaMoon />
                Dark
              </button>
            </div>
          </div>

          {/* ================= NOTIFICATIONS ================= */}

          <div className="settingsCard">
            <div className="cardTitle">
              <FaBell />

              <h2>Notifications</h2>
            </div>

            <div className="settingRow">
              <div>
                <h4>Price alerts</h4>

                <p>When a watchlist stock hits a target</p>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  checked={priceAlerts}
                  onChange={() => setPriceAlerts(!priceAlerts)}
                />

                <span className="slider"></span>
              </label>
            </div>

            <div className="settingRow">
              <div>
                <h4>Order updates</h4>

                <p>When an order is filled</p>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  checked={orderUpdates}
                  onChange={() => setOrderUpdates(!orderUpdates)}
                />

                <span className="slider"></span>
              </label>
            </div>

            <div className="settingRow">
              <div>
                <h4>Market news</h4>

                <p>Daily market highlights</p>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  checked={marketNews}
                  onChange={() => setMarketNews(!marketNews)}
                />

                <span className="slider"></span>
              </label>
            </div>

            <div className="settingRow">
              <div>
                <h4>Email notifications</h4>

                <p>Receive updates via email</p>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={() => setEmailNotifications(!emailNotifications)}
                />

                <span className="slider"></span>
              </label>
            </div>
          </div>

          {/* ================= SECURITY ================= */}

          <div className="settingsCard">
            <div className="cardTitle">
              <FaShieldAlt />

              <h2>Security</h2>
            </div>

            <div className="settingRow">
              <div>
                <h4>Two-factor authentication</h4>

                <p>Extra layer of account security</p>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  checked={twoFactor}
                  onChange={() => setTwoFactor(!twoFactor)}
                />

                <span className="slider"></span>
              </label>
            </div>

            <div
              className="settingRow clickable"
              onClick={() => navigate("/change-password")}
            >
              <div className="settingLeft">
                <FaLock />

                <span>Change Password</span>
              </div>

              <FaChevronRight />
            </div>
          </div>

          {/* ================= PRIVACY & LANGUAGE ================= */}

          <div className="settingsCard">
            <div className="cardTitle">
              <FaGlobe />

              <h2>Privacy & Language</h2>
            </div>

            <div className="settingRow">
              <div>
                <h4>Public Profile</h4>

                <p>Let others view your trading statistics</p>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  checked={publicProfile}
                  onChange={() => setPublicProfile(!publicProfile)}
                />

                <span className="slider"></span>
              </label>
            </div>

            <div className="settingRow">
              <div>
                <h4>Usage Analytics</h4>

                <p>Help improve SB Stocks</p>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={() => setAnalytics(!analytics)}
                />

                <span className="slider"></span>
              </label>
            </div>

            <div className="languageBox">
              <label>Language</label>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>English (US)</option>
                <option>English (UK)</option>
                <option>Hindi</option>
                <option>Telugu</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
