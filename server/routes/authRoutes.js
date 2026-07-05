const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");


const {
  registerUser,
  loginUser,
  getProfile,
} = require("../controllers/authController");
router.get("/profile", protect, getProfile);

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

module.exports = router;