import { Router } from "express";
import Song from "../models/Song.js";
const router = Router();

// ✅ Fetch songs with optional genre filter
router.get("/", async (req, res) => {
  try {
    const { genres } = req.query;
    let filter = {};
    if (genres) {
      const arr = genres.split(",").map(g => g.trim().toLowerCase());
      filter = { genres: { $in: arr } };
    }
    const songs = await Song.find(filter).limit(50);
    res.json(songs);
  } catch {
    res.status(500).json({ msg: "Failed to fetch songs" });
  }
});

export default router;
