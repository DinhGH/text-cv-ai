import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;
const URL = `https://generativelanguage.googleapis.com/v1/models?key=${API_KEY}`;

async function main() {
  try {
    const response = await fetch(URL);
    const data = await response.json();

    console.log("\n=== MODELS AVAILABLE FOR YOUR API KEY ===\n");

    if (!data.models) {
      console.log("No models returned. Your API key may be restricted.");
      console.log(data);
      return;
    }

    data.models.forEach((m) => {
      console.log(
        `- ${m.name} | methods: ${m.supportedGenerationMethods?.join(", ")}`
      );
    });
  } catch (err) {
    console.error("ERROR:", err);
  }
}

main();
