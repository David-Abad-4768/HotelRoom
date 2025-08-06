import mongoose from "mongoose";

const dbConnection = async () => {
  const mongoUri = process.env.DATABASE_URL;

  try {
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB successfully!");
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  }
};

export default dbConnection;
