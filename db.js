const mongoose = require("mongoose");

const MONGO_URL = process.env.MONGO_URL;

console.log("MONGO_URL =", process.env.MONGO_URL);

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("DB connected successfully");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;
