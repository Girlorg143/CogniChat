const dotenv = require("dotenv");
dotenv.config();

const OpenAI = require("openai");
const axios = require("axios");

// 🔹 OpenRouter client (for text tasks only)
const openrouter = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

// ===================== TEXT-BASED CONTROLLERS =====================

exports.summaryController = async (req, res) => {
  try {
    const { text } = req.body;
    const completion = await openrouter.chat.completions.create({
      model: "openai/gpt-3.5-turbo",
      messages: [{ role: "user", content: `Summarize this:\n${text}` }],
      max_tokens: 500,
      temperature: 0.5,
    });

    return res.status(200).json({ summary: completion.choices[0].message.content });
  } catch (err) {
    console.error("OpenRouter API Error:", err?.response?.data || err.message);
    return res.status(500).json({ message: "Failed to generate summary" });
  }
};

exports.paragraphController = async (req, res) => {
  try {
    const { text } = req.body;
    const completion = await openrouter.chat.completions.create({
      model: "mistralai/mistral-7b-instruct",
      messages: [{ role: "user", content: `Write a detailed paragraph about:\n${text}` }],
      max_tokens: 500,
      temperature: 0.5,
    });

    return res.status(200).json({ paragraph: completion.choices[0].message.content });
  } catch (err) {
    console.error("OpenRouter API Error:", err?.response?.data || err.message);
    return res.status(500).json({ message: "Failed to generate paragraph" });
  }
};

exports.chatbotController = async (req, res) => {
  try {
    const { text } = req.body;
    const completion = await openrouter.chat.completions.create({
      model: "mistralai/mistral-7b-instruct",
      messages: [{ role: "user", content: text }],
      max_tokens: 300,
      temperature: 0.7,
    });

    return res.status(200).json({ message: completion.choices[0].message.content });
  } catch (err) {
    console.error("OpenRouter API Error:", err?.response?.data || err.message);
    return res.status(500).json({ message: "Chatbot failed to respond" });
  }
};

exports.jsconverterController = async (req, res) => {
  try {
    const { text } = req.body;
    const completion = await openrouter.chat.completions.create({
      model: "mistralai/mistral-7b-instruct",
      messages: [
        { role: "user", content: `Convert these instructions into JavaScript code:\n${text}` },
      ],
      max_tokens: 400,
      temperature: 0.25,
    });

    return res.status(200).json({ code: completion.choices[0].message.content });
  } catch (err) {
    console.error("OpenRouter API Error:", err?.response?.data || err.message);
    return res.status(500).json({ message: "Failed to generate code" });
  }
};

// ===================== IMAGE CONTROLLER (Clipdrop) =====================



exports.scifiImageController = async (req, res) => {
  try {
    const { text } = req.body;

    // ✅ Use ClipDrop text-to-image API
    const response = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      { prompt: text },
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API_KEY,
          "Content-Type": "application/json",
        },
        responseType: "arraybuffer", // Return image buffer
      }
    );

    // Convert image buffer to base64
    const imageBase64 = Buffer.from(response.data, "binary").toString("base64");
    const imageUrl = `data:image/png;base64,${imageBase64}`;

    return res.status(200).json({ image: imageUrl });
  } catch (err) {
    console.error("ClipDrop API Error:", err?.response?.data || err.message);
    return res.status(500).json({ message: "Failed to generate image" });
  }
};
