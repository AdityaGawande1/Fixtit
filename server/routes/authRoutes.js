import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// Per-process abuse guard for public authentication endpoints.
const authAttempts = new Map();
const authRateLimit = (req, res, next) => {
  const key = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const current = authAttempts.get(key);
  if (!current || now - current.startedAt > 15 * 60 * 1000) {
    authAttempts.set(key, { startedAt: now, count: 1 });
    return next();
  }
  current.count += 1;
  if (current.count > 30) {
    return res.status(429).json({ success: false, message: "Too many authentication attempts. Please try again later." });
  }
  next();
};
const issueToken = user => jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
const publicUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role });

router.post("/register", authRateLimit, async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!name || !email || !password) return res.status(400).json({ success: false, message: "Name, email and password are required." });
    if (name.length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ success: false, message: "Enter a valid name and email address." });
    if (password.length < 8) return res.status(400).json({ success: false, message: "Password must be at least 8 characters." });
    if (req.body.role && req.body.role !== "user") return res.status(403).json({ success: false, message: "Public registration is limited to resident accounts." });
    if (await User.findOne({ email })) return res.status(409).json({ success: false, message: "An account with this email already exists." });
    const user = await User.create({ name, email, password, role: "user" });
    res.status(201).json({ success: true, message: "Account created.", token: issueToken(user), user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: "An account with this email already exists." });
    res.status(500).json({ success: false, message: "Registration failed. Please try again." });
  }
});

router.post("/login", authRateLimit, async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!email || !password) return res.status(400).json({ success: false, message: "Email and password are required." });
    const user = await User.findOne({ email });
    if (!user || user.isActive === false || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ success: false, message: "Invalid email or password." });
    res.json({ success: true, message: "Signed in successfully.", token: issueToken(user), user: publicUser(user) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Sign in failed. Please try again." });
  }
});

export default router;
