import { Router } from "express";
import Song from "../models/Song.js";
import History from "../models/History.js";
const router = Router();

// ✅ Recommend based on most selected genre by user
router.get("/", async (req, res) => {
  try {
    const { userId, genres } = req.query;
    let preferredGenre = null;

    // Get most selected genre by user
    if (userId) {
      const genreStats = await History.aggregate([
        { $match: { userId: userId, action: "genre_select" } },
        { $group: { _id: "$genre", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 1 }
      ]);

      if (genreStats.length > 0) {
        preferredGenre = genreStats[0]._id;
      }
    }

    // If user chose genres this time, use it, else fallback to history
    let genreList = genres ? genres.split(",") : (preferredGenre ? [preferredGenre] : []);

    let songs;

    if (genreList.length > 0) {
      songs = await Song.aggregate([
        { $match: { genres: { $in: genreList } } },
        { $sample: { size: 20 } }
      ]);
    } else {
      // No genre → show random
      songs = await Song.aggregate([{ $sample: { size: 20 } }]);
    }

    res.json({ preferredGenre, songs });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Failed to recommend" });
  }
});

export default router;
