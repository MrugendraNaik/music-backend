import { Router } from "express";
import User from "../models/User.js";
const router = Router();

// ✅ Signup - Save user profile
router.post("/signup", async (req, res) => {
  console.log("📩 SIGNUP API HIT — Body:", req.body); // ✅ Log when route is triggered

  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      console.log("⚠ Missing fields");
      return res.status(400).json({ msg: "Missing fields" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      console.log("⚠ User already exists");
      return res.status(409).json({ msg: "User already exists" });
    }

    // ✅ Insert into MongoDB
    const user = await User.create({ name, email, password });

    console.log("✅ USER CREATED IN DB:", user._id);

    res.json({ userId: user._id, name: user.name, email: user.email, premium: user.premium });
  } catch (err) {
    console.error("❌ SIGNUP FAILED:", err); // ✅ Print actual MongoDB error
    res.status(500).json({ msg: "Signup failed", error: err.message });
  }
});

// ✅ Login - Return user info
router.post("/login", async (req, res) => {
  console.log("🔐 LOGIN ATTEMPT:", req.body); // ✅ Debug log

  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      console.log("❌ Invalid login credentials");
      return res.status(401).json({ msg: "Invalid credentials" });
    }

    console.log("✅ LOGIN SUCCESS:", user.email);
    res.json({ userId: user._id, name: user.name, email: user.email, premium: user.premium });
  } catch (err) {
    console.error("❌ LOGIN FAILED:", err);
    res.status(500).json({ msg: "Login failed", error: err.message });
  }
});

export default router;
