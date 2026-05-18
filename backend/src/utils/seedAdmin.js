import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { Admin } from "../models/Admin.js";

const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;

if (!MONGODB_URI) {
  console.error("MONGODB_URI is required");
  process.exit(1);
}

if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !ADMIN_NAME) {
  console.error("ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_NAME are required");
  process.exit(1);
}

try {
  await mongoose.connect(MONGODB_URI);
  const email = ADMIN_EMAIL.toLowerCase();
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  const existing = await Admin.findOne({ email });

  if (existing) {
    existing.name = ADMIN_NAME;
    existing.passwordHash = passwordHash;
    await existing.save();
    console.log("Admin updated");
  } else {
    await Admin.create({
      name: ADMIN_NAME,
      email,
      passwordHash,
    });
    console.log("Admin created");
  }

  await mongoose.disconnect();
  process.exit(0);
} catch (err) {
  console.error("Failed to create admin:", err);
  process.exit(1);
}
