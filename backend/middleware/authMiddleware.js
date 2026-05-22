const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = await User.findById(decoded.id).select("-password");

      if (!user) {
        return res.status(401).json({
          message: "User not found"
        });
      }

      if (user.status === "Inactive") {
        return res.status(403).json({
          message: "User account is inactive"
        });
      }

      req.user = user;
      next();
    } else {
      return res.status(401).json({
        message: "Not authorized, token missing"
      });
    }
  } catch (error) {
    return res.status(401).json({
      message: "Not authorized, token failed"
    });
  }
};

module.exports = protect;