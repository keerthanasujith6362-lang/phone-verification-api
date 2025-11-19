const router = require("express").Router();
const ctrl = require("../controllers/authController");
const guard = require("../middleware/authGuard");

router.post("/send-otp", ctrl.requestOtp);
router.post("/verify", ctrl.verifyOtp);
router.get("/me", guard, ctrl.me);

module.exports = router;
