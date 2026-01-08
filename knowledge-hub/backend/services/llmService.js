const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const summarizeWithLLM = async (content) => {
    // If API key is missing, return a mocked summary
    if (!process.env.GEMINI_API_KEY) {
        console.warn('GEMINI_API_KEY not found. Returning mock summary.');
        return `[MOCK SUMMARY] This is a summarized version of the content: ${content.substring(0, 50)}...`;
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `Summarize the following article content in a concise way (max 3 sentences):\n\n${content}`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Gemini Error:', error);
        throw new Error('Failed to generate summary with Gemini');
    }
};

module.exports = { summarizeWithLLM };
