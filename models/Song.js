import mongoose from "mongoose";

const songSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    artist: { type: String, required: true },
    genres: { type: [String], index: true },
    mood: { type: String, default: "neutral" },
    url: { type: String, default: "#" },
    image: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Song", songSchema);
