import { GoogleGenAI } from "@google/genai";

const getClient = () => {
    if(!process.env.API_KEY) {
        throw new Error("API Key not found");
    }
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const sendMessageToGemini = async (history: {role: string, text: string}[], userMessage: string): Promise<string> => {
    try {
        const ai = getClient();
        const model = "gemini-2.5-flash"; // Use flash for speed as per guidelines for basic text
        
        // Prepare contents for the chat
        // Note: The history format in this app is simple objects, we need to convert to Gemini format if using full chat history,
        // but for a simple "Ask AI" helper, single-turn or simple context is often enough. 
        // We will do a robust chat implementation.
        
        const chat = ai.chats.create({
            model,
            config: {
                systemInstruction: `You are an expert on cryptography, specifically the Lorenz SZ40/42 machine (Tunny) and the work of Bletchley Park (Bill Tutte, Tommy Flowers, Colossus). 
                Provide concise, educational answers about how the machine works, its history, or how to use this simulator.
                Do not decrypt messages yourself, explain the *process*. 
                The simulator has 12 wheels (5 Chi, 5 Psi, 2 Mu).
                Be helpful and keep the tone relevant to a WW2 codebreaking context.`
            }
        });

        // Add history (simplified for this demo, usually you'd iterate properly)
        // Since we don't have persistent session storage for the 'chat' object in this stateless service function,
        // we'll just send the message with the history as context in the prompt or use sendMessage if we kept the object alive.
        // For this React App structure, creating a fresh chat with history is safer for simulating a session.
        
        // However, @google/genai Chat object is stateful.
        // We will just send the current message for simplicity, assuming the user asks independent questions, 
        // or we would need to maintain the 'chat' instance in a React Ref. 
        // Let's assume single-turn Q&A for the helper to keep it robust against refresh.
        
        const response = await ai.models.generateContent({
            model,
            contents: [
                ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
                { role: 'user', parts: [{ text: userMessage }] }
            ]
        });

        return response.text || "No response received.";

    } catch (error) {
        console.error("Gemini Error:", error);
        return "Transmission intercepted. The line is dead. (API Error)";
    }
};
