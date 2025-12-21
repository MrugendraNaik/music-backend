import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    plan: { type: String, enum: ["discovery", "harmony", "symphony"], required: true },
    price: { type: Number, required: true },
    status: { type: String, enum: ["active", "cancelled"], default: "active" },
    startedAt: { type: Date, default: Date.now },
    expiresAt: { type: Date } // optional - for real systems
  },
  { timestamps: true }
);

export default mongoose.model("Subscription", subscriptionSchema);
