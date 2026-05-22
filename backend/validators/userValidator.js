const validateUserStatus = (req, res, next) => {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({
      message: "Status is required"
    });
  }

  if (!["Active", "Inactive"].includes(status)) {
    return res.status(400).json({
      message: "Status must be Active or Inactive"
    });
  }

  next();
};

module.exports = validateUserStatus;