require('dotenv').config();

const apiKey = process.env.GEMINI_API_KEY;
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

console.log("🔑 Testing API Key:", apiKey.substring(0, 10) + "...");
console.log("📡 Connecting to Google servers...");

fetch(url)
  .then(res => res.json())
  .then(data => {
    if (data.error) {
      console.error("\n❌ API ERROR:", data.error.message);
      console.log("💡 Fix: Go to Google AI Studio and ensure the key is active.");
    } else {
      console.log("\n✅ SUCCESS! Your key works. Available Models:");
      console.log("------------------------------------------------");
      data.models.forEach(model => {
        // Filter for models that support 'generateContent'
        if (model.supportedGenerationMethods.includes("generateContent")) {
          console.log(`Model Name: ${model.name.replace("models/", "")}`);
        }
      });
      console.log("------------------------------------------------");
      console.log("👉 Update your server.js with one of the names above.");
    }
  })
  .catch(err => console.error("Network Error:", err));