import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    songId: { type: mongoose.Schema.Types.ObjectId, ref: "Song" }, // optional, only if playing
    genre: { type: String }, // store genre from personalise click
    action: { type: String, enum: ["genre_select", "play", "skip"], default: "genre_select" }
  },
  { timestamps: true }
);

export default mongoose.model("History", historySchema);
