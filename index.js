const express = require('express');
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const HTTP_Server = express();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

HTTP_Server.get('/', async(req, res) => {
  try {
    debugger
    const result = await model.generateContent("I would like to learn about AI in simple terms.");
    const response = await result.response;
    res.status(200).json({"response": response.text()});
  } catch (error) {
    console.error("Error generating content:", error);
    res.status(500).json({"error": "Failed to generate AI content."});
  }
});

HTTP_Server.listen(3000, (error) => {
  if (error) {
    console.error(`Error starting server: ${error.message}`);
    process.exit(1);
  }
  console.log('✅ Server is running on port 3000');
});