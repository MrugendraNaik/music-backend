import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import songsRoutes from "./routes/songs.routes.js";
import recommendRoutes from "./routes/recommend.routes.js";
import historyRoutes from "./routes/history.routes.js";
import subscriptionRoutes from "./routes/subscription.routes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ✅ Debug log
console.log("🔌 Starting Express Server...");

// ✅ Root endpoint check
app.get("/", (req, res) => res.send("✅ EchoRaga API Running — Backend Connected"));

// ✅ Register Routes
app.use("/api/auth", authRoutes);
app.use("/api/songs", songsRoutes);
app.use("/api/recommend", recommendRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/subscription", subscriptionRoutes);

const PORT = process.env.PORT || 4000;

// ✅ Connect to DB FIRST, then start server
connectDB(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB Connection Confirmed");

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed", err);
  });
