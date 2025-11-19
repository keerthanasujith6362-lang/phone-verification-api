const User = require("../models/User");
const Otp = require("../models/Otp");
const sendSms = require("../utils/sms");
const { createToken } = require("../utils/token");

function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

exports.requestOtp = async (req, res) => {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error: "Phone missing" });

    const code = generateOtp();

    const otp = new Otp({
        phone,
        code,
        expiresAt: new Date(Date.now() + 120 * 1000)
    });

    await otp.save();
    await sendSms(phone, `Your code is ${code}`);

    res.json({ message: "OTP sent" });
};

exports.verifyOtp = async (req, res) => {
    const { phone, code } = req.body;

    const record = await Otp.findOne({ phone, used: false }).sort({ _id: -1 });
    if (!record) return res.status(400).json({ error: "OTP not found" });

    if (record.expiresAt < new Date())
        return res.status(400).json({ error: "Expired" });

    if (record.code !== code)
        return res.status(400).json({ error: "Invalid code" });

    record.used = true;
    await record.save();

    let user = await User.findOne({ phone });
    if (!user) user = await User.create({ phone, verified: true });
    else user.verified = true;

    await user.save();

    const token = createToken({ id: user._id });

    res.json({ message: "Verified", token });
};

exports.me = async (req, res) => {
    const user = await User.findById(req.user.id);
    res.json({ user });
};
