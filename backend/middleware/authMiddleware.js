const jwt = require("jsonwebtoken");
const User = require("../models/User"); // ✅ IMPORT USER MODEL

// Verify Token Middleware
const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Access Denied. No Token Provided" });
  }

  try {
    const token = authHeader.split(" ")[1]; // Bearer TOKEN
    const decoded = jwt.verify(token, "secretkey");

    // ✅ FETCH FULL USER FROM DB
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }

    // ✅ ATTACH COMPLETE USER (includes department)
    req.user = user;

    next();

  } catch (error) {
    return res.status(400).json({ message: "Invalid Token" });
  }
};

module.exports = verifyToken;