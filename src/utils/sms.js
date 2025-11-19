// sms.js - Safe SMS sender with fallback mode

const twilio = require("twilio");

let client = null;

// Initialize Twilio only if credentials are correct
try {
    const sid = process.env.TWILIO_SID;
    const token = process.env.TWILIO_TOKEN;

    if (sid && sid.startsWith("AC") && token) {
        client = twilio(sid, token, {
            lazyLoading: true
        });
        console.log("Twilio client initialized");
    } else {
        console.log("Twilio not initialized: using FAKE SMS mode");
    }
} catch (err) {
    console.log("Twilio init failed → FAKE SMS mode");
    client = null;
}

async function sendSms(phone, msg) {
    // Fallback SMS mode during development
    if (!client) {
        console.log("[FAKE SMS] To:", phone, "Msg:", msg);
        return;
    }

    try {
        return await client.messages.create({
            from: process.env.TWILIO_FROM,
            to: phone,
            body: msg
        });
    } catch (err) {
        console.error("Real SMS failed → switching to fallback");
        console.error("Twilio Error:", err.message);

        // Fallback to fake SMS so the app does not break
        console.log("[FAKE SMS AFTER FAILURE] To:", phone, "Msg:", msg);
    }
}

module.exports = sendSms;
