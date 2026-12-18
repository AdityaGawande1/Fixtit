import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import technicianRoutes from "./routes/technicianRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import bootstrapUsers from "./config/bootstrapUsers.js";
import backfillComplaints from "./config/backfillComplaints.js";

dotenv.config();

const app = express();
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",").map(origin => origin.trim()).filter(Boolean);

app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true, limit: "20kb" }));

app.get("/", (_req, res) => res.json({ success: true, message: "FixIt API is online." }));
app.get("/api/health", (_req, res) => res.status(200).json({ success: true, message: "FixIt backend is healthy." }));
app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/technician", technicianRoutes);
app.use("/api/ai", aiRoutes);

app.use((req, res) => res.status(404).json({ success: false, message: "API endpoint not found." }));
app.use((error, _req, res, _next) => {
  console.error("Request error:", error.message);
  res.status(error.message.includes("CORS") ? 403 : 500).json({
    success: false,
    message: error.message.includes("CORS") ? "This origin is not allowed." : "An unexpected server error occurred."
  });
});

const PORT = process.env.PORT || 5000;
const startServer = async () => {
  if (!process.env.MONGODB_URI || !process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    console.error("Set MONGODB_URI and a JWT_SECRET of at least 32 characters in server/.env.");
    process.exit(1);
  }
  await connectDB();
await backfillComplaints();
await bootstrapUsers();

app.listen(PORT, () => {
  console.log(`FixIt API listening on port ${PORT}`);
});
};

startServer();
