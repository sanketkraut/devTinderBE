const express = require("express");
const bcrypt = require("bcrypt");
const { userAuth } = require("../middlewares/auth");
const {
  validateEditProfileFields,
  validateUpdatePasswordFields,
} = require("../utils/validation");
const User = require("../models/user");
const profileRouter = express.Router();

profileRouter.get("/profile/view", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.status(200).json({
      message: "User profile loaded successfully!",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      message: "An error occured while loading profile!",
      error: error.message,
    });
  }
});

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    if (!validateEditProfileFields(req)) {
      throw new Error("Invalid edit request!");
    }
    const loggedInUser = req.user;
    Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]));

    await loggedInUser.save();
    res.status(200).json({
      message: `${loggedInUser.firstName}, your profile has been updated successfully!`,
      data: loggedInUser,
    });
  } catch (error) {
    res.status(400).json({
      message: "An error occured while updating profile!",
      error: error.message,
    });
  }
});

profileRouter.patch("/profile/password", userAuth, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!validateUpdatePasswordFields(req)) {
      throw new Error("Invalid update password request!");
    }
    const loggedInUser = req.user;
    const isPasswordValid = await loggedInUser.validatePassword(oldPassword);
    if (!isPasswordValid) {
      throw new Error("Existing password is wrong!");
    }
    const passwordHash = await bcrypt.hash(newPassword, 10);

    await User.findByIdAndUpdate(
      { _id: loggedInUser._id },
      { password: passwordHash },
    );

    res
      .clearCookie("token")
      .status(200)
      .json({
        message: `${loggedInUser.firstName}, your password has been updated successfully! Please login again!`,
      });
  } catch (error) {
    res.status(400).json({
      message: "An error occured while updating password!",
      error: error.message,
    });
  }
});

module.exports = profileRouter;
