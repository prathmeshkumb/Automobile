import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    serviceRequired: { type: String, trim: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    preferredDate: { type: Date },
    message: { type: String, trim: true },
    status: { type: String, default: "new", enum: ["new", "confirmed", "cancelled"] },
  },
  { timestamps: true }
);

export const Booking = mongoose.model("Booking", bookingSchema);
