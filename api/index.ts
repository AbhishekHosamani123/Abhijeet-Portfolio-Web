import express from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// Initialize Gemini safely
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// API endpoint for generating space log
app.post("/api/generate-voyage", async (req, res) => {
  try {
    const { destination, vessel, propulsion, crewRole, passengerName } = req.body;

    if (!destination || !vessel || !passengerName) {
      return res.status(400).json({ error: "Missing required voyage details." });
    }

    if (!ai) {
      // Beautiful fallback narrative if API key is not supplied
      return res.json({
        log: `STAR ENTRY // DATE 20.06.26-ALPHA\n\nBoarding procedures are finalized for the outbound flight of ${vessel}. Outer atmospheric lock holds steady, and propulsion core (${propulsion}) reports standard warm-up cycle completed. Our passenger, ${passengerName}, has successfully aligned with the core navigation crew as ${crewRole}. \n\nTarget locked: ${destination}. As the terminal thrusters ignite, we leave the warmth of Earth's shadow behind, pushing past the blue line of our sky. Journey status is green. Deep space awaits.`
      });
    }

    const prompt = `Write an immersive, poetic, but highly sci-fi digital travel log entry (strictly 100-130 words) for a voyage from Earth.
      Traveler Name: ${passengerName}
      Destination: ${destination}
      vessel: ${vessel}
      Propulsion Tech: ${propulsion}
      Traveler's Crew Role: ${crewRole}

      Tone: futuristic, technological, awe-inspiring, aesthetic.
      Format: Start with "STAR LOG // [RANDOM HIGHLY SCI-FI STAR DATE ID]". Insert some blank spaces or break it into beautiful paragraph chunks. End with a hopeful futuristic sign-off. Do not use markdown asterisk styling. Keep the layout text-clean.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.85,
      },
    });

    const logText = response.text || "Diagnostic query returned zero output.";
    res.json({ log: logText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error?.message || "Failed to generate celestial voyage log." });
  }
});

export default app;
