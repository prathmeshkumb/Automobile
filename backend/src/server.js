import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDb } from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import sparePartRoutes from "./routes/sparePartRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandlers.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("src/public/uploads"));

const port = process.env.PORT || 4000;

await connectDb(process.env.MONGODB_URI);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/users", userRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/spareparts", sparePartRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
