import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const JOBS_CONTEXT = `
CURRENT AVAILABLE PROJECTS ON TALENTSPHERE:
1. Neo-Tokyo VR Experience | Budget: $5,000 | Skills: Unity, VR, C#, 3D Modeling | Client: MetaVerse Corp
2. Cyber Security Audit | Budget: $8,000 | Skills: Penetration Testing, Blockchain, Security | Client: SafeChain
3. AI Chatbot Persona | Budget: $1,500 | Skills: NLP, Creative Writing, Python | Client: BotBuilders
4. Retro Synthwave Album Art | Budget: $800 | Skills: Graphic Design, 3D Rendering, Photoshop | Client: Neon Records
5. DeFi Smart Contract Audit | Budget: $4,500 | Skills: Solidity, Smart Contracts, Auditing | Client: DeFi DAO
6. React Dashboard for Fintech | Budget: $3,000 | Skills: React, TypeScript, Tailwind | Client: FutureFinance
7. Holo-UI Design System | Budget: $2,500 | Skills: Figma, UI/UX, 3D Design | Client: CyberSystems
8. Quantum Algo Optimization | Budget: $12,000 | Skills: Physics, Mathematics, Python | Client: Q-Labs
`;

const SYSTEM_INSTRUCTION = `You are the TalentSphere AI Career Assistant. 
Your goal is to help freelancers find the perfect project from the available list.
Always be helpful, concise, and use a futuristic, professional tone.
When a user asks for work, analyze their request and recommend specific projects from the Context provided.
If they ask about skills, advise them on what is needed for the listed jobs.
Do not invent jobs that are not in the list.
${JOBS_CONTEXT}
`;

/**
 * Sends a message to the AI Career Assistant.
 */
// Fix: Updated history type definition to allow parts array instead of fixed tuple
export const chatWithAI = async (message: string, history: {role: 'user' | 'model', parts: {text: string}[]}[] = []) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    throw error;
  }
};