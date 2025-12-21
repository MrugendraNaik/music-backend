import { Router } from "express";
import Subscription from "../models/Subscription.js";
import User from "../models/User.js";
const router = Router();

// ✅ Store plan selection/payment click
router.post("/start", async (req, res) => {
  try {
    const { userId, plan, price } = req.body;
    if (!userId || !plan || !price) return res.status(400).json({ msg: "Missing fields" });

    // Mark user premium if Harmony/Symphony
    if (plan !== "discovery") {
      await User.findByIdAndUpdate(userId, { premium: true });
    }

    // Save subscription entry
    const sub = await Subscription.create({
      userId,
      plan,
      price,
      status: "active",
      startedAt: new Date()
    });

    res.json({ msg: "Subscription saved", subscriptionId: sub._id });
  } catch (err) {
    res.status(500).json({ msg: "Subscription failed" });
  }
});

export default router;
