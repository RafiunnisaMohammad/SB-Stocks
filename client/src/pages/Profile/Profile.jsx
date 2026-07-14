import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Profile.css";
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
  FaWallet,
  FaEnvelope,
  FaPhone,
  FaShieldAlt,
  FaMapMarkerAlt,
  FaEdit,
} from "react-icons/fa";

import logo from "../../assets/logo/logo.png";

const Profile = () => {
  const navigate = useNavigate();

  // ==========================================
  // USER DATA
  // ==========================================



  const [user, setUser] = useState({});

  // ==========================================
  // STATES
  // ==========================================

  const [showNotifications, setShowNotifications] = useState(false);

  const [showProfile, setShowProfile] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const [editUser, setEditUser] = useState(user);

  // ==========================================
  // SAMPLE NOTIFICATIONS
  // ==========================================

  const notifications = [
    "Portfolio updated successfully.",
    "Tesla reached your target price.",
    "Apple stock gained 5% today.",
    "New market news available.",
  ];

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {
    setEditUser({
      ...editUser,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================================
  // SAVE PROFILE
  // ==========================================

  const handleSave = () => {
    setUser(editUser);

    setShowEditModal(false);
  };

  // ==========================================
  // JSX STARTS IN PART 2
  // ==========================================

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

    setUser(data);
    setEditUser(data);

  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {
  fetchProfile();
}, []);

  return (
    <div className="profilePage">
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

            <li className="active">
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
            <div className="wallet">
              <FaWallet />₹{Number(user.balance || 0).toLocaleString()}
            </div>

            {/* Notification */}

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

              <span>{user.name}</span>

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

        <div className="pageHeader">
          <h1>My Profile</h1>

          <p>Manage your account and virtual wallet.</p>
        </div>

        {/* =====================================================
            PART 3 STARTS HERE
            Profile Card
            Personal Information
            Statistics Cards
        ===================================================== */}
        {/* ================= PROFILE CONTENT ================= */}

        <div className="profileContent">
          {/* ========= LEFT PROFILE CARD ========= */}

          <div className="profileCard">
            <div className="profileAvatar">
              {user.name
  ? user.name
      .split(" ")
      .map((word) => word[0])
      .join("")
  : "U"}
            </div>

            <h2>{user.name}</h2>

            <p>Premium Virtual Trader</p>

            <div className="walletCard">
              <span>
                <FaWallet />
                Virtual Wallet
              </span>

              <h1>₹{Number(user.balance || 0).toLocaleString()}</h1>
            </div>

            <button className="editBtn" onClick={() => setShowEditModal(true)}>
              <FaEdit />
              Edit Profile
            </button>
          </div>

          {/* ========= RIGHT SECTION ========= */}

          <div className="profileRight">
            {/* ===== PERSONAL INFORMATION ===== */}

            <div className="infoSection">
              <h2>Personal Information</h2>

              <div className="infoGrid">
                <div className="infoCard">
                  <FaEnvelope className="infoIcon" />

                  <div>
                    <small>Email</small>

                    <h4>{user.email}</h4>
                  </div>
                </div>

                <div className="infoCard">
                  <FaPhone className="infoIcon" />

                  <div>
                    <small>Phone</small>

                    <h4>{user.phone}</h4>
                  </div>
                </div>

                <div className="infoCard">
                  <FaMapMarkerAlt className="infoIcon" />

                  <div>
                    <small>Location</small>

                    <h4>{user.location}</h4>
                  </div>
                </div>

                <div className="infoCard">
                  <FaShieldAlt className="infoIcon" />

                  <div>
                    <small>Member Since</small>

                    <h4>{user.createdAt
  ? new Date(user.createdAt).toLocaleDateString()
  : ""}</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* ===== STATISTICS ===== */}

            <div className="statsGrid">
              <div className="statCard">
                <h2>₹{Number(user.portfolioValue || 0).toLocaleString()}</h2>

                <p>Portfolio Value</p>
              </div>

              <div className="statCard">
                <h2>{user.totalTrades}</h2>

                <p>Total Trades</p>
              </div>

              <div className="statCard">
                <h2>{user.winRate}%</h2>

                <p>Win Rate</p>
              </div>
            </div>

            {/* ==========================================
                PART 4 STARTS HERE
                Security Section
                Edit Profile Modal
                Closing JSX
            ========================================== */}
            {/* ================= SECURITY SECTION ================= */}

            
          </div>
        </div>

        {/* ================= EDIT PROFILE MODAL ================= */}

        {showEditModal && (
          <div className="modalOverlay">
            <div className="editModal">
              <h2>Edit Profile</h2>

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={editUser.name}
                onChange={handleChange}
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={editUser.email}
                onChange={handleChange}
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={editUser.phone}
                onChange={handleChange}
              />

              <input
                type="text"
                name="location"
                placeholder="Location"
                value={editUser.location}
                onChange={handleChange}
              />

              <div className="modalButtons">
                <button className="saveBtn" onClick={handleSave}>
                  Save Changes
                </button>

                <button
                  className="cancelBtn"
                  onClick={() => {
                    setEditUser(user);
                    setShowEditModal(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
