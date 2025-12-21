import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true }, // (Plain for demo - OK for now)
    premium: { type: Boolean, default: false }, // Set true when subscription happens
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
