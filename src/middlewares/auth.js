const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      throw new Error("Please login!");
    }
    const JWT_SECRET = process.env.JWT_SECRET;
    const decodedObj = await jwt.verify(token, JWT_SECRET);
    const { _id } = decodedObj;
    const user = await User.findById(_id);
    if (!user) {
      throw new Error("User not found!");
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({
      message: "An error occured while authorizing user!",
      error: error.message,
    });
  }
};

module.exports = {
  userAuth,
};
