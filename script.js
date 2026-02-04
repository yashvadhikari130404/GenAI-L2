import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:"AIzaSyAcimxRK1IG0NraoTRnlplma2Rpoy7e0TI"});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
        {
            role: "user",
            parts:[{text: "what is my name"}]
        },
        {
            role:"model",
            parts:[{text: "As an AI, I don't have access to personal information "}]
        },
        {
            role: "user",
            parts:[{text: "My name is Yash"}]
        },
        {
            role: "model",
            parts:[{text: "It's nice to meet you, Yash!"}]
        },
        {
            role: "user",
            parts:[{text: "What is my name?"}]
        }
    ],
  });
  console.log(response.text);
}

await main();