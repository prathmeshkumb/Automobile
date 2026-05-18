import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    message: { type: String, required: true, trim: true },
    status: { type: String, default: "new", enum: ["new", "replied", "closed"] },
  },
  { timestamps: true }
);

export const Contact = mongoose.model("Contact", contactSchema);
