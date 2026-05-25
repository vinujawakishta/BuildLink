const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri || !mongoUri.startsWith("mongodb")) {
      console.warn("MONGO_URI is not set to a valid MongoDB connection string; skipping database connection.");
      return;
    }

    await mongoose.connect(mongoUri);

    console.log("MongoDB Connected");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectDB;