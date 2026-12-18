import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();

const createAdmin = async () => {
  const email = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  const name = process.env.ADMIN_NAME || "FixIt Administrator";
  if (!email || password.length < 8) {
    console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 8 characters) in server/.env.");
    process.exit(1);
  }
  try {
    await connectDB();
    const existing = await User.findOne({ email });
    if (existing) {
      console.log("An account with this admin email already exists; no changes made.");
      process.exit(0);
    }
    await User.create({ name, email, password, role: "admin" });
    console.log("Admin account created. Sign in using the credentials from your environment.");
    process.exit(0);
  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exit(1);
  }
};
createAdmin();
