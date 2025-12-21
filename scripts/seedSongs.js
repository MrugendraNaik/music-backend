import dotenv from "dotenv";
import mongoose from "mongoose";
import Song from "../models/Song.js";
import { connectDB } from "../config/db.js";

dotenv.config();

// ✅ FINAL FULL CURATED MUSIC LIST (Correct Schema Format)
const songs = [
  // --- 🎧 Existing Anime/J-Pop Entries ---
  {
    title: "ヒロイン育成計画 (Villainess Management Plan)",
    artist: "Reol",
    genres: ["J-Pop"],
    mood: "Energetic",
    url: "https://www.youtube.com/watch?v=-FCYE87P5Ks",
    image: "https://img.youtube.com/vi/-FCYE87P5Ks/hqdefault.jpg"
  },
  {
    title: "No Title",
    artist: "Reol / Vocaloid",
    genres: ["J-Pop"],
    mood: "Digital",
    url: "https://www.youtube.com/watch?v=2uNq1ncvH2I",
    image: "https://img.youtube.com/vi/2uNq1ncvH2I/hqdefault.jpg"
  },
  {
    title: "夜に駆ける (Racing Into The Night)",
    artist: "YOASOBI",
    genres: ["J-Pop"],
    mood: "Emotional",
    url: "https://www.youtube.com/watch?v=x8VYWazR5mE",
    image: "https://img.youtube.com/vi/x8VYWazR5mE/hqdefault.jpg"
  },
  {
    title: "群青 (Gunjou)",
    artist: "YOASOBI",
    genres: ["J-Pop"],
    mood: "Calm",
    url: "https://www.youtube.com/watch?v=Y4nEEZwckuU",
    image: "https://img.youtube.com/vi/Y4nEEZwckuU/hqdefault.jpg"
  },
  {
    title: "World is Mine",
    artist: "Hatsune Miku",
    genres: ["J-Pop"],
    mood: "Digital",
    url: "https://www.youtube.com/watch?v=EgEB3Z5mE34",
    image: "https://img.youtube.com/vi/EgEB3Z5mE34/hqdefault.jpg"
  },
  {
    title: "Melt",
    artist: "Hatsune Miku",
    genres: ["J-Pop"],
    mood: "Soft",
    url: "https://www.youtube.com/watch?v=zIwAHkw7XFY",
    image: "https://img.youtube.com/vi/zIwAHkw7XFY/hqdefault.jpg"
  },

  // --- 🎤 Pop ---
  {
    title: "Cruel Summer",
    artist: "Taylor Swift",
    genres: ["Pop"],
    mood: "Energetic",
    url: "https://www.youtube.com/watch?v=ic8j13piAhQ",
    image: "https://img.youtube.com/vi/ic8j13piAhQ/hqdefault.jpg"
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    genres: ["Pop"],
    mood: "Retro",
    url: "https://www.youtube.com/watch?v=4NRXx6U8ABQ",
    image: "https://img.youtube.com/vi/4NRXx6U8ABQ/hqdefault.jpg"
  },

  // --- 🎧 K-Pop ---
  {
    title: "Dynamite",
    artist: "BTS",
    genres: ["K-Pop"],
    mood: "Dance",
    url: "https://www.youtube.com/watch?v=gdZLi9oWNZg",
    image: "https://img.youtube.com/vi/gdZLi9oWNZg/hqdefault.jpg"
  },
  {
    title: "Kill This Love",
    artist: "BLACKPINK",
    genres: ["K-Pop"],
    mood: "Powerful",
    url: "https://www.youtube.com/watch?v=2S24-y0Ij3Y",
    image: "https://img.youtube.com/vi/2S24-y0Ij3Y/hqdefault.jpg"
  },

  // --- 🎤 Hip-Hop ---
  {
    title: "SICKO MODE",
    artist: "Travis Scott",
    genres: ["Hip-Hop"],
    mood: "Heavy",
    url: "https://www.youtube.com/watch?v=6ONRf7h3Mdk",
    image: "https://img.youtube.com/vi/6ONRf7h3Mdk/hqdefault.jpg"
  },
  {
    title: "God's Plan",
    artist: "Drake",
    genres: ["Hip-Hop"],
    mood: "Chill",
    url: "https://www.youtube.com/watch?v=xpVfcZ0ZcFM",
    image: "https://img.youtube.com/vi/xpVfcZ0ZcFM/hqdefault.jpg"
  },

  // --- 🎚 Dance / EDM ---
  {
    title: "Faded",
    artist: "Alan Walker",
    genres: ["EDM"],
    mood: "Atmospheric",
    url: "https://www.youtube.com/watch?v=60ItHLz5WEA",
    image: "https://img.youtube.com/vi/60ItHLz5WEA/hqdefault.jpg"
  },
  {
    title: "Alone",
    artist: "Marshmello",
    genres: ["EDM"],
    mood: "Electronic",
    url: "https://www.youtube.com/watch?v=ALZHF5UqnU4",
    image: "https://img.youtube.com/vi/ALZHF5UqnU4/hqdefault.jpg"
  },

  // --- 🎛 Electronic ---
  {
    title: "Shelter",
    artist: "Porter Robinson",
    genres: ["Electronic"],
    mood: "Emotional",
    url: "https://www.youtube.com/watch?v=fzQ6gRAEoy0",
    image: "https://img.youtube.com/vi/fzQ6gRAEoy0/hqdefault.jpg"
  },
  {
    title: "Strobe",
    artist: "Deadmau5",
    genres: ["Electronic"],
    mood: "Chill",
    url: "https://www.youtube.com/watch?v=tKi9Z-f6qX4",
    image: "https://img.youtube.com/vi/tKi9Z-f6qX4/hqdefault.jpg"
  },

  // --- 🎭 Indie ---
  {
    title: "Apocalypse",
    artist: "Cigarettes After Sex",
    genres: ["Indie"],
    mood: "Dreamy",
    url: "https://www.youtube.com/watch?v=fwK7ggA3-bU",
    image: "https://img.youtube.com/vi/fwK7ggA3-bU/hqdefault.jpg"
  },
  {
    title: "Nobody",
    artist: "Mitski",
    genres: ["Indie"],
    mood: "Melancholy",
    url: "https://www.youtube.com/watch?v=qooWnw5rEcI",
    image: "https://img.youtube.com/vi/qooWnw5rEcI/hqdefault.jpg"
  },

  // --- 🎻 Folk ---
  {
    title: "Photograph",
    artist: "Ed Sheeran",
    genres: ["Folk"],
    mood: "Soft",
    url: "https://www.youtube.com/watch?v=nSDgHBxUbVQ",
    image: "https://img.youtube.com/vi/nSDgHBxUbVQ/hqdefault.jpg"
  },
  {
    title: "Let Her Go",
    artist: "Passenger",
    genres: ["Folk"],
    mood: "Emotional",
    url: "https://www.youtube.com/watch?v=RBumgq5yVrA",
    image: "https://img.youtube.com/vi/RBumgq5yVrA/hqdefault.jpg"
  },

  // --- 🎸 Metal ---
  {
    title: "Gimme Chocolate",
    artist: "BABYMETAL",
    genres: ["Metal"],
    mood: "Energetic",
    url: "https://www.youtube.com/watch?v=WIKqgE4BwAY",
    image: "https://img.youtube.com/vi/WIKqgE4BwAY/hqdefault.jpg"
  },
  {
    title: "Duality",
    artist: "Slipknot",
    genres: ["Metal"],
    mood: "Aggressive",
    url: "https://www.youtube.com/watch?v=6fVE8kSM43I",
    image: "https://img.youtube.com/vi/6fVE8kSM43I/hqdefault.jpg"
  },

  // --- 🎼 Classical ---
  {
    title: "Nuvole Bianche",
    artist: "Ludovico Einaudi",
    genres: ["Classical"],
    mood: "Calm",
    url: "https://www.youtube.com/watch?v=kcihcYEOeic",
    image: "https://img.youtube.com/vi/kcihcYEOeic/hqdefault.jpg"
  },
  {
    title: "Time (Inception OST)",
    artist: "Hans Zimmer",
    genres: ["Classical"],
    mood: "Epic",
    url: "https://www.youtube.com/watch?v=RxabLA7UQ9k",
    image: "https://img.youtube.com/vi/RxabLA7UQ9k/hqdefault.jpg"
  },

  // --- 🎷 Jazz ---
  {
    title: "Fly Me to the Moon",
    artist: "Frank Sinatra",
    genres: ["Jazz"],
    mood: "Smooth",
    url: "https://www.youtube.com/watch?v=ZEcqHA7dbwM",
    image: "https://img.youtube.com/vi/ZEcqHA7dbwM/hqdefault.jpg"
  },
  {
    title: "What a Wonderful World",
    artist: "Louis Armstrong",
    genres: ["Jazz"],
    mood: "Relaxed",
    url: "https://www.youtube.com/watch?v=CWzrABouyeE",
    image: "https://img.youtube.com/vi/CWzrABouyeE/hqdefault.jpg"
  },

  // --- 🎙 R&B / Soul ---
  {
    title: "Snooze",
    artist: "SZA",
    genres: ["R&B"],
    mood: "Smooth",
    url: "https://www.youtube.com/watch?v=V1Pl8CzNzCw",
    image: "https://img.youtube.com/vi/V1Pl8CzNzCw/hqdefault.jpg"
  },
  {
    title: "Dead Man Walking",
    artist: "Brent Faiyaz",
    genres: ["R&B"],
    mood: "Moody",
    url: "https://www.youtube.com/watch?v=J5zFf0T2C4M",
    image: "https://img.youtube.com/vi/J5zFf0T2C4M/hqdefault.jpg"
  }
];

const seedSongs = async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    console.log("✅ MongoDB Connected");
    console.log("🎯 USING DATABASE:", mongoose.connection.name);

    for (const song of songs) {
      await Song.create(song);
      console.log(`🎵 Added: ${song.title}`);
    }

    mongoose.connection.close();
    console.log("✅ All curated songs seeded successfully!");
  } catch (err) {
    console.error("❌ Seeder failed:", err);
    mongoose.connection.close();
  }
};

seedSongs();
