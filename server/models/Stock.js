const mongoose = require("mongoose");

const stockSchema = new mongoose.Schema(
  {
    symbol: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    currentPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    previousPrice: {
      type: Number,
      default: 0,
      min: 0,
    },
    sector: {
  type: String,
  default: "General",
  trim: true,
},

marketCap: {
  type: String,
  default: "Not Available",
},

pe: {
  type: Number,
  default: 0,
},

volume: {
  type: String,
  default: "Not Available",
},

high: {
  type: Number,
  default: 0,
},

low: {
  type: Number,
  default: 0,
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Stock", stockSchema);