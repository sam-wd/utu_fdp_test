import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini AI client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Toast & Wish Generator Endpoint
app.post("/api/gemini/toast", async (req, res) => {
  try {
    const { name = "Birthday Queen", mood = "Chic & Glam", theme = "Chapter 26", type = "toast" } = req.body;

    const ai = getGeminiClient();

    if (!ai) {
      // Fallback creative messages if API key is not configured yet
      const fallbackToasts: Record<string, string[]> = {
        toast: [
          `Here's to ${name} turning 26! May your days be filled with golden sunsets, unlimited iced lattes, effortless grace, and unstoppable ambition. Cheers to your best year yet! 🥂✨`,
          `Happy 26th Birthday, ${name}! 26 is the perfect blend of knowing who you are and having the world at your feet. Keep shining, dreaming, and blooming! 💖🌟`,
          `To ${name} at 26 — smarter, bolder, more gorgeous, and utterly magnetic. May Chapter 26 bring you endless laughter, unforgettable trips, and pure joy! 🎉🥂`
        ],
        caption: [
          `Chapter 26: Golden hour hits different now ✨ 🥂 #Turning26 #TwentySixAndThriving #BirthdayGirl`,
          `26 years of sparkle, strength, and sweet memories. Ready for everything Chapter 26 has in store 👑🌸`,
          `Entering 26 with clear skin, high standards, and a heart full of gratitude ✨🥂`
        ],
        horoscope: [
          `✨ Year 26 Horizon for ${name}: Jupiter aligns with your ambition this year! Expect major personal breakthroughs, unexpected aesthetic trips, deep meaningful friendships, and a glowing financial surge. Your confidence is your superpower this year!`,
          `🌟 Chapter 26 Energy: This is your era of magnetic attraction. Whatever you set your heart on will align effortlessly. Embrace creative risks and celebrate every small victory!`
        ]
      };

      const pool = fallbackToasts[type] || fallbackToasts.toast;
      const randomText = pool[Math.floor(Math.random() * pool.length)];
      return res.json({ text: randomText, source: "fallback" });
    }

    let prompt = "";
    if (type === "caption") {
      prompt = `Generate a stylish, aesthetic, high-vibe Instagram caption for a 26-year-old girl named ${name}. Mood: ${mood}. Include appropriate emojis and hashtags. Keep it concise, punchy, and confident.`;
    } else if (type === "horoscope") {
      prompt = `Write an inspiring, uplifting, personalized 'Year 26 Fortune & Life Horoscope' for ${name} who is turning 26 today. Mood: ${mood}. Mention themes of self-growth, travel, glowing energy, career success, and love. Keep it within 3-4 inspiring sentences.`;
    } else {
      prompt = `Write a heartfelt, elegant, and memorable birthday toast to celebrate ${name}'s 26th birthday. Tone/Mood: ${mood}. Theme: ${theme}. Make it personal, empowering, joyful, and worthy of raising a glass!`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert celebratory toastmaster, copywriter, and lifestyle writer specialized in chic, elegant, empowering birthday celebrations.",
        temperature: 0.85,
      },
    });

    const generatedText = response.text || "Cheers to turning 26 in absolute style!";
    return res.json({ text: generatedText, source: "gemini" });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({
      error: "Failed to generate toast",
      fallback: "Here is to 26 incredible years of life, love, and laughter! Happy Birthday! 🎉✨"
    });
  }
});

// AI Guestbook Response Assistant Endpoint
app.post("/api/gemini/thank-you", async (req, res) => {
  try {
    const { guestName = "Friend", message = "Happy birthday!", recipientName = "Sophia" } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        thankYouText: `Thank you so much, ${guestName}! Your sweet words mean the world to me! 💖✨`,
        source: "fallback"
      });
    }

    const prompt = `Write a warm, appreciative 1-2 sentence thank you response from ${recipientName} (turning 26) to her friend ${guestName} who wrote this birthday wish: "${message}". Make it cute, genuine, and friendly.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      },
    });

    return res.json({
      thankYouText: response.text?.trim() || `Thank you so much, ${guestName}! 💕`,
      source: "gemini"
    });
  } catch (err) {
    console.error("Thank you generation error:", err);
    return res.json({
      thankYouText: "Thank you so much for the lovely birthday wish! 💖✨",
      source: "fallback"
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
