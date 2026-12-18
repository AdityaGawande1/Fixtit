import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();

const createTechnician = async () => {
  const email = String(process.env.TECHNICIAN_EMAIL || "").trim().toLowerCase();
  const password = process.env.TECHNICIAN_PASSWORD || "";
  const name = process.env.TECHNICIAN_NAME || "FixIt Technician";
  if (!email || password.length < 8) {
    console.error("Set TECHNICIAN_EMAIL and TECHNICIAN_PASSWORD (at least 8 characters) in server/.env.");
    process.exit(1);
  }
  try {
    await connectDB();
    const existing = await User.findOne({ email });
    if (existing) {
      console.log("An account with this technician email already exists; no changes made.");
      process.exit(0);
    }
    await User.create({ name, email, password, role: "technician" });
    console.log("Technician account created. Sign in using the credentials from your environment.");
    process.exit(0);
  } catch (error) {
    console.error("Technician creation failed:", error.message);
    process.exit(1);
  }
};
createTechnician();
