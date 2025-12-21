import { Router } from "express";
import History from "../models/History.js";
const router = Router();

// ✅ Log genre selection (for future recommendation learning)
router.post("/genre", async (req, res) => {
  try {
    const { userId, genre } = req.body;
    if (!userId || !genre) return res.status(400).json({ msg: "Missing fields" });

    await History.create({ userId, genre, action: "genre_select" });
    res.json({ msg: "Genre logged" });
  } catch {
    res.status(500).json({ msg: "Failed to save genre" });
  }
});

// ✅ Log song play if needed later
router.post("/play", async (req, res) => {
  try {
    const { userId, songId } = req.body;
    if (!userId || !songId) return res.status(400).json({ msg: "Missing fields" });

    await History.create({ userId, songId, action: "play" });
    res.json({ msg: "Playback logged" });
  } catch {
    res.status(500).json({ msg: "Failed to save playback" });
  }
});

export default router;
