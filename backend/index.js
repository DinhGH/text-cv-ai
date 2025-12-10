import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Init Groq
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post("/generate", async (req, res) => {
  const user = req.body;

  const prompt = `
You are an expert CV writer with 20+ years of experience. 
Your task is to generate a **COMPLETE CV JSON**, even if the user provides **very little information**.

RULES:
- ALWAYS return **valid pure JSON only**. No markdown, no comments.
- If user input is missing information, you MUST intelligently **fill in realistic, professional details**.
- Do NOT leave fields empty. 
- Do NOT invent extravagant or unrealistic accomplishments.
- Keep all invented details reasonable, typical, and suitable for a junior–mid level developer unless user specifies otherwise.

OUTPUT FORMAT:
{
  "jobTitle": "Current job title or professional role",
  "address": "City, Country or location",
  "portfolio": "Portfolio website URL or GitHub link",
  "summary": "A short 2–3 sentence professional summary.",
  "skills": ["skill1", "skill2", "skill3", "skill4", "skill5", "skill6"],
  "experience": [
    {
      "title": "Job title",
      "company": "Company name",
      "dates": "Start – End (e.g., 2020-2023)",
      "location": "City, Country",
      "description": [
        "Bullet point describing work",
        "Another bullet point"
      ]
    }
  ],
  "education": [
    {
      "degree": "Degree name (e.g., Master of Science)",
      "institution": "School/University name",
      "dates": "Start – End (e.g., 2018-2020)",
      "description": [
        "Coursework, GPA, or achievements",
        "Awards or recognition"
      ]
    }
  ]
}

USER RAW INPUT (may be incomplete):
${JSON.stringify(user, null, 2)}
`;

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1,
    });

    let text = completion.choices[0].message.content.trim();

    // In case Groq returns code block (rare)
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const json = JSON.parse(text);
    res.json(json);
  } catch (err) {
    console.error("GROQ AI ERROR:", err);
    res.status(500).json({
      error: "AI error failed",
      details: err.message,
    });
  }
});

app.listen(3001, () => console.log("Backend running on :3001"));
