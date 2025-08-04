# 🚀 CogniChat - AI GPT Utility Web App

CogniChat is a full-stack AI-powered web app built using the MERN stack (MongoDB, Express, React, Node.js). It integrates with OpenRouter and ClipDrop APIs to offer advanced AI utilities such as chatbot, summarizer, JS converter, and sci-fi image generator — all with JWT-based authentication.

---

## 🧠 Features

- 💬 AI Chatbot (OpenRouter)
- 📝 Text Summarizer
- 📄 Paragraph Generator
- 💻 JavaScript Code Converter
- 🌌 Sci-Fi Image Generator (ClipDrop)
- 🔐 JWT Authentication

---

## 📦 Tech Stack

- **Frontend**: React, Material UI
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **APIs**: OpenRouter (for GPT tasks), ClipDrop (for image generation)
- **Auth**: JWT-based Login/Register

---

## 🚀 Getting Started (Local Setup)

### 1. Clone the Project

```bash
git clone https://github.com/YourUsername/CogniChat.git
cd CogniChat

2. Install Dependencies

cd server
npm install

cd ../client
npm install

3. Setup Environment Variables
In the /server folder, create a .env file and add:

PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
CLIPDROP_API_KEY=your_clipdrop_api_key

4. Start the App

# Start Backend
cd server
npm run dev

# Start Frontend
cd ../client
npm start

### Give it a star if helpful!




