const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getProfileDashboard,
  updateProfile,
  changePassword,
} = require("../controllers/profileController");

// Get profile
router.get("/", protect, getProfileDashboard);

// Update profile
router.put("/", protect, updateProfile);

// Change password
router.put("/change-password", protect, changePassword);

module.exports = router;