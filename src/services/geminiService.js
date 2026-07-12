import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

let aiInstance = null;

const getAiInstance = () => {
  if (!aiInstance) {
    if (!apiKey) {
      throw new Error(
        "Gemini API key is missing. Please set VITE_GEMINI_API_KEY in your .env file."
      );
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
};

const buildRoastPrompt = (teamAName, teamBName) => {
  return `You are a witty, charismatic football commentator known for your hilarious banter.

Generate a funny, light-hearted roast about the rivalry between ${teamAName} and ${teamBName} in the World Cup context.

Rules:
- Keep it friendly and funny — absolutely NO offensive, racist, or genuinely hurtful content
- Include 1 real historical reference if relevant (a famous match, goal, or moment between these teams)
- Write in a style that fans of BOTH teams would laugh at
- Maximum 3 short paragraphs
- Add a fun fact or a cheeky one-liner at the end
- Use football/soccer terminology naturally
- If these teams don't have a direct World Cup rivalry, create banter based on their general football culture and reputation

Format the response as plain text with paragraph breaks. Do not use markdown formatting.`;
};

const generateRoast = async (teamA, teamB) => {
  const ai = getAiInstance();

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: buildRoastPrompt(teamA.name, teamB.name),
  });

  return response.text;
};

export { generateRoast, buildRoastPrompt };
