const { verifyToken } = require("../utils/token");

module.exports = function (req, res, next) {
    const auth = req.headers.authorization;

    if (!auth || !auth.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Token missing" });
    }

    try {
        const token = auth.split(" ")[1];
        req.user = verifyToken(token);
        next();
    } catch {
        res.status(401).json({ error: "Invalid token" });
    }
};
