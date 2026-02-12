const express = require("express");
const bcrypt = require("bcrypt");
const { validateSignUpData } = require("../utils/validation");
const User = require("../models/user");

const authRouter = express.Router();

authRouter.post("/signup", async (req, res) => {
  try {
    validateSignUpData(req);
    const { firstName, lastName, emailId, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = new User({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });
    const data = await newUser.save();
    const token = await data.getJWT();
    res.cookie("token", token, {
      expires: new Date(Date.now() + 8 * 3600000),
    });
    res.status(201).json({
      message: "User created successfully!",
      data,
    });
  } catch (error) {
    res.status(400).json({
      message: "An error occured while creating user!",
      error: error.message,
    });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    const user = await User.findOne({ emailId });
    if (!user) {
      throw new Error("Invalid credentials!");
    }
    const isPasswordValid = await user.validatePassword(password);
    if (!isPasswordValid) {
      throw new Error("Invalid credentials!");
    }
    const token = await user.getJWT();
    res.cookie("token", token, {
      expires: new Date(Date.now() + 24 * 3600000),
    });
    res.status(200).json({
      message: "User logged in successfully!",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      message: "An error occured while logging in!",
      error: error.message,
    });
  }
});

authRouter.post("/logout", async (req, res) => {
  try {
    res.clearCookie("token");
    res.status(200).json({
      message: "User logged out successfully!",
      data: {},
    });
  } catch (error) {
    res.status(400).json({
      message: "An error occured while logging out!",
      error: error.message,
    });
  }
});

module.exports = authRouter;
