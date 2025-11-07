require("dotenv").config();
console.log("Mongobd uri", process.env.MONGODB_URI);

const mongoose = require("mongoose");
const express = require("express");
const app = express();
const cors = require("cors");
const userAuthRoutes = require("./routes/userauth");

app.use(cors());
app.use(express.json());
app.use("/userauth",userAuthRoutes)

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

app.get("/", (req, res) => {
  res.send("Backend and DB is running successfully!!!!");
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`sever is listening on port ${port}`);
});
