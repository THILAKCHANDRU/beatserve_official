const express = require("express");
const router = express.Router();
const userCred = require("../model/userCredentials");
const bcrypt = require("bcryptjs");

router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    const exist = await userCred.findOne({ username });
    if (exist) {
      return res.status(400).json({ message: "user already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userCred({
      username: username,
      password: hashedPassword,
    });
    await newUser.save();
    res.status(201).json({ message: "user registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
