const mongoose = require("mongoose");

async function connectDB() {
  await mongoose.connect(process.env.MongoDB_Url);
  console.log("MongoDB connected successfully");
}

module.exports = connectDB;
