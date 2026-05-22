const validateAuth = (req, res, next) => {
  const { name, email, password } = req.body;

  if (req.path === "/register") {
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required"
      });
    }
  }

  if (req.path === "/login") {
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }
  }

  next();
};

module.exports = validateAuth;