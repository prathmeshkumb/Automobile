import mongoose from "mongoose";

export async function connectDb(mongoUri) {
  if (!mongoUri) {
    console.warn("MONGODB_URI is not set. Skipping DB connection.");
    return null;
  }

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
    return conn;
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err;
  }
}
