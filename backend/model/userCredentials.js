const mongoose = require("mongoose");

const userCredentialsSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    unique: true,
    required: true,
  },
});

module.exports = mongoose.model("userCredentials", userCredentialsSchema);