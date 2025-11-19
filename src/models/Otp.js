const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
    phone: String,
    code: String,
    expiresAt: Date,
    used: { type: Boolean, default: false }
});

module.exports = mongoose.model("Otp", otpSchema);
